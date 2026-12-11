import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE TWO SHELVES: the pre-generics shelf of Object   */
/* (every read a cast, the wrong object a runtime crash at the read)  */
/* against the parameterized shelf of Trail (the compiler standing    */
/* at the door, refusing a Member at the line).                       */
/* ------------------------------------------------------------------ */

function jav43ShelvesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 470" role="img" aria-label="The two shelves. Left, the 2004 shelf of Object: the door checks nothing, a Trail and a Member sit side by side in the slots, every read needs a cast, and the wrong object off the shelf crashes at the read with a ClassCastException far from the line that armed it. Right, the parameterized shelf of Trail: the compiler stands at the door, accepts the three Trails, refuses a Member at the line, and every read hands back a Trail with no cast written.">`)
  parts.push(`<defs><marker id="jav43aArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">two shelves, two eras — the shelf of everything against the shelf of Trail</text>`)
  // LEFT PANEL — the 2004 shelf of Object
  parts.push(`<rect x="22" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="219" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the 2004 shelf — a shelf of Object</text>`)
  parts.push(`<text x="219" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">the door checks nothing — every add is accepted</text>`)
  parts.push(`<rect x="52" y="104" width="334" height="132" rx="8" fill="none" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="219" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ArrayList — no type argument, the 2004 form</text>`)
  parts.push(`<text x="219" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 0 — a Trail (Kalsubai)</text>`)
  parts.push(`<text x="219" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 1 — a Trail (Rajgad)</text>`)
  parts.push(`<text x="219" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">slot 2 — a Member (Asha) — slipped in</text>`)
  parts.push(`<text x="219" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the shelf cannot tell them apart — all are Object</text>`)
  parts.push(`<text x="219" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">read 0 with a cast to Trail — survives</text>`)
  parts.push(`<text x="219" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">read 2 with a cast to Trail — ClassCastException</text>`)
  parts.push(`<text x="219" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">the crash lands at the read</text>`)
  parts.push(`<text x="219" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">armed at the add — three lines earlier</text>`)
  // RIGHT PANEL — the parameterized shelf of Trail
  parts.push(`<rect x="424" y="44" width="394" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="621" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the parameterized shelf — a shelf of Trail</text>`)
  parts.push(`<text x="621" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">the compiler stands at the door</text>`)
  parts.push(`<rect x="454" y="104" width="334" height="132" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="621" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ArrayList&lt;Trail&gt; — the argument in the declaration</text>`)
  parts.push(`<text x="621" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 0 — a Trail (Kalsubai)</text>`)
  parts.push(`<text x="621" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 1 — a Trail (Harishchandragad)</text>`)
  parts.push(`<text x="621" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slot 2 — a Trail (Rajgad)</text>`)
  parts.push(`<text x="621" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">every read hands back a Trail</text>`)
  parts.push(`<text x="621" y="262" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">add a Trail — accepted at the door</text>`)
  parts.push(`<text x="621" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">add a Member — REFUSED at the line</text>`)
  parts.push(`<text x="621" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">no suitable method found for add(Member)</text>`)
  parts.push(`<text x="621" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the bug dies at the desk — no run needed</text>`)
  // the law strip
  parts.push(`<rect x="22" y="396" width="796" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the shelf of everything trusts you and crashes at the read</text>`)
  parts.push(`<text x="420" y="440" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the shelf of Trail checks at the door — and the wrong kind never gets in</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks43a: Block[] = [
  {
    kind: 'heading',
    text: 'The shelf of everything — the pre-generics price',
  },
  {
    kind: 'para',
    text: 'The chapter has grown the club’s world twice over. Lesson 4.1 traced the bloodline — Guide under Member, the abstract Trip above DayTrip and Expedition — and priced the dispatch verdict; lesson 4.2 pinned the contracts, from canLead to the sealed permits list. What the club still does not own is a container that grows. Chapter 2’s arrays served nobly, but their one rigid law — the fixed length, chosen at creation and never revisited — was priced there honestly, and a trek club’s season does not stay the same size. The 2026 committee wants shelves: a shelf of trails holding exactly the three the club walks — Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — and a shelf of members holding all five.',
  },
  {
    kind: 'para',
    text: 'Java’s shelf is the ArrayList class — the growable list that chapter 6 will make the backbone of the club’s collections. An ArrayList begins small and grows by one each time an element is added: no capacity arithmetic by hand, no ch. 2 resizing loop. But growability is only half of what a shelf must decide. The other half is what it is allowed to hold, and Java has given two very different answers to that question in its lifetime — an old answer that trusted the programmer completely, and a modern answer that checks at the door. This lesson walks both, because the modern answer cannot be understood honestly without the old one, and because the difference between them hides the single most surprising fact about how Java runs your code.',
  },
  {
    kind: 'para',
    text: 'The old answer rests on one type. Generic programming means writing code that works for objects of many types, and the pre-generics world achieved it with a shelf of Object — the ancestor at the very top of the class hierarchy that lesson 4.1’s diagram drew. Because every reference type descends from Object, a shelf that holds Object holds anything: a Trail, a Member, a String, whatever arrives at the door. That permissiveness is total, and it is priced in two currencies the club pays on every single read. The program below is the honest 2004 form — pinned in this chapter’s ledger as the pre-generics era — run against the club’s own objects.',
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
    note: 'The program compiles without one complaint. Every add is legal because everything is an Object; both casts are legal because a cast is a promise the compiler cannot verify. When the refusal comes, it is the runtime’s, on the last line — aimed at a reader who never made the mistake.',
  },
  {
    kind: 'table',
    caption: 'The 2004 shelf’s ledger — what the compiler does with each line, and what the runtime does instead.',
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
    text: 'Price the crash before fixing the design, because its location is the real scandal. The crime is committed at the third add — the line that let a Member onto a shelf of trails. The sentence is carried out on the last line, by a cast written by somebody who merely assumed the shelf was honest. Nothing points back: the exception names the read line, not the add line, and in a real program the two can sit in different files, written months apart by different hands.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Noise — every read of a shelf of Object must spell a cast, so the honest reads pay the tax the dishonest ones caused.',
      'Unchecked promises — the compiler accepts every cast, because the shelf can only promise Object at a read.',
      'Mislocated failure — the wrong object enters at an add and detonates at a read, far from the line that armed it.',
    ],
  },
  {
    kind: 'para',
    text: 'It is worth pausing on why the old shelf accepted everything, because the answer is a chapter theme in miniature. Lesson 4.1 drew the hierarchy with Object at the very top: every Trail is an Object, every Member is an Object, and every Guide is both a Member and an Object. A shelf of Object is therefore a shelf that speaks only the least common language — it can hold anything because it promises nothing. Chapter 2’s arrays made the opposite trade: a Trail array holds trails only, and its length is fixed at birth. The 2004 shelf chose flexibility and paid in trust; the array chose rigidity and kept its type. The modern shelf, as the next section shows, buys both — but the purchase has a receipt, and the receipt is this lesson’s title.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The compatibility bet — why 2004 still lives in the bytecode',
    text: 'Generics arrived with Java 5 in 2004, and the designers faced a hard constraint: programs already compiled had to keep running unchanged, side by side with new generic code. They kept one virtual machine and one ArrayList class for everybody, and implemented the new type checks as a compile-time overlay rather than a runtime mechanism. The choice held the ecosystem together — and it is also why this chapter pins THE ERASURE VERDICT, arriving in the next section: the shelf of trails and the shelf of members share one runtime class. Hold the two-sided fact now and the rest of the lesson becomes consequence: the compiler adds the checks, the JVM forgets the parameter.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Generic programming',
        def: 'Writing code that works for objects of many types without rewriting it per type. The club’s one shelf class serves trails and members alike — that reuse is the whole point.',
      },
      {
        term: 'Object (the root type)',
        def: 'The class at the very top of Java’s type hierarchy; every reference type descends from it, so a variable of type Object can name any object at all. The 2004 shelf exploited exactly that permissiveness.',
      },
      {
        term: 'Type argument',
        def: 'The specific type supplied to a generic type in a declaration — Trail for a shelf of Trail, Member for a shelf of Member. It is written between angle brackets in code and spoken in words in prose.',
      },
      {
        term: 'Parameterized type',
        def: 'A generic type together with its supplied type argument — the shelf of Trail as one single, checkable type, distinct from the shelf of Member even though both compile to one runtime class.',
      },
      {
        term: 'Cast',
        def: 'An explicit instruction to treat an expression as a more specific type — the Trail cast in front of a read. In the pre-generics world the compiler accepted every such promise; the runtime was left to keep it or break it.',
      },
      {
        term: 'ClassCastException',
        def: 'The runtime’s refusal when a cast does not match the object’s actual class — the Member read as a Trail. It lands at the cast line, not at the line that stored the wrong object.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two shelves. Left — the 2004 shelf of Object: the door checks nothing, a Trail and a Member sit side by side, every read needs a cast, and the wrong object off the shelf crashes at the read, far from the add that armed it. Right — the parameterized shelf of Trail: the compiler stands at the door, accepts the trails, refuses a Member at the line with no suitable method found for add(Member), and every read hands back a Trail with no cast written.',
    svg: jav43ShelvesSvg(),
  },
  {
    kind: 'para',
    text: 'So the old world must be left behind, and the fix is famously small: one declaration. Since Java 5 the shelf declaration carries a type argument, and that single addition turns the shelf from a container that trusts you into a container that checks you. The next two sections price that change at the door and at the read — and then ask the uncomfortable question of where the checking actually lives. The club’s two shelves are the pinned census of this lesson: 3 trails on one, 5 members on the other, and never the twain.',
  },
  {
    kind: 'heading',
    text: 'The parameterized world — the compiler checks at the door',
  },
  {
    kind: 'para',
    text: 'Write the argument and the shelf stops being a shelf of everything. A declaration of an ArrayList of Trail names the element type the way a variable declaration names its type, and the compiler polices both directions of the shelf from that one fact. What goes in must be a Trail, or the door refuses. What comes out is a Trail, so the read needs no cast. A second shelf declared as an ArrayList of Member draws a different door with the same rule: the two shelves of this lesson’s census — the 3-trail shelf and the 5-member shelf — are different types to the compiler, checked separately, mixed never.',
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
    note: 'The bare angle brackets on the right-hand side are the diamond — javac infers the type argument from the variable’s declared type, so Trail is written once and once only. The last line is left in on purpose: it is the refusal this section prices.',
  },
  {
    kind: 'para',
    text: 'The read side improves by exactly the amount the write side did. The old shelf could promise only an Object, so every read opened with a cast; the new shelf promises a Trail, so a read of any slot arrives already typed — no cast written by you, no promise you have to keep, no gamble taken at the desk. Notice the economy of the trade: the declaration tells the compiler what every read returns, once, so a season’s hundred reads cost nothing at the keyboard. One declaration replaces a hundred promises.',
  },
  {
    kind: 'para',
    text: 'The refusal at the door deserves to be read slowly, because it is the pinned witness of the parameterized world. The attempt to add Asha — a Member, and even a Guide — to the trail shelf never compiles. The compiler’s message names the crime at the line: no suitable method found for add(Member). It does not say maybe, it does not defer the question to the runtime, and it does not require a test run: the wrong kind is caught at your desk, before a single trekker runs the program. Compare the 2004 shelf, where the same line compiled silently and the failure surfaced chapters later, in somebody else’s cast.',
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
    note: 'This is the compile-time refusal of the chapter’s ledger: the parameterized world rejects the line before the program exists, and the message names the type that did not fit. The fix — delete the line, or move Asha to the member shelf — is found in seconds, by the person who wrote the bug.',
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
    text: 'The exam registers — OCA, OCP, and the AP CS A multiple choice — repeatedly test the difference between the three things a program can say when a type does not fit. In the parameterized world, an add that does not fit is a compile error that names the type at the line. In the cast world, a mismatched read is the runtime’s ClassCastException. In the raw world of the next section, the program says neither: it accepts everything and pays with a warning. Learn to identify the verdict from where the failure lands — before the program runs, while it runs, or never at all — and these questions stop being risky.',
  },
  {
    kind: 'para',
    text: 'So the checks are real — the door refuses, the read arrives typed. The natural next question is the one this lesson is named for. If the trail shelf and the member shelf are genuinely different types, policed differently at every door, then the running program must carry two different classes — one per kind of shelf, the way the club keeps one ledger per kind of member. Ask the JVM. The answer is the most quoted verdict in this chapter, and it rearranges everything you thought you just learned.',
  },
]
