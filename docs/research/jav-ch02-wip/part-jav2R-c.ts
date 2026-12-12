import type { Block } from '../../../src/data/library/types'

function jav2RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk every line — never',
      s2: 'guess from the last one',
      t1: 'the int wrap · 7 / 2 = 3',
      t2: 'the ignored return value'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: '== on strings · km[5]',
      t2: 'the missing base case'
    },
    {
      title: 'Count the work',
      s1: 'count probes, passes and',
      s2: 'calls — state the worst case',
      t1: 'binary: 1 probe for 301',
      t2: '3 swaps · 5 calls · 120'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 200" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk every line; traps are the int wrap and the ignored return. Find the bug — name the law each line relies on; traps are == on strings, km[5] and the missing base case. Count the work — count probes, passes and calls; witnesses are the 1-probe binary hit and the 3 swaps, 5 calls, 120 factorial.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="170" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

function jav2RTraceSvg(): string {
  let s = '<svg viewBox="0 0 1000 252" role="img" aria-label="The mutation-ignored trap and its fix. Left: calling toUpperCase and ignoring the return creates a discarded RAJGAD object that no variable holds, so t still points at Rajgad and the program prints Rajgad. Right: assigning the return re-points t to the new RAJGAD object while the original Rajgad is untouched, and the program prints RAJGAD.">'
  s += '<defs>'
  s += '<marker id="j2rTrN" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker>'
  s += '<marker id="j2rTrR" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#dc2626"/></marker>'
  s += '<marker id="j2rTrG" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#059669"/></marker>'
  s += '<marker id="j2rTrF" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#94a3b8"/></marker>'
  s += '</defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<line x1="506" y1="44" x2="506" y2="240" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<text x="56" y="60" font-size="13" fill="#dc2626" font-weight="700">the trap — the return ignored</text>'
  s += '<rect x="56" y="92" width="48" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="80" y="111" font-size="13" fill="#1e293b" text-anchor="middle">t</text>'
  s += '<line x1="104" y1="106" x2="160" y2="106" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rTrN)"/>'
  s += '<rect x="164" y="88" width="104" height="36" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>'
  s += '<text x="216" y="110" font-size="13" fill="#1e293b" text-anchor="middle">Rajgad</text>'
  s += '<text x="258" y="76" font-size="12" fill="#dc2626">returns NEW</text>'
  s += '<line x1="268" y1="106" x2="310" y2="106" stroke="#dc2626" stroke-width="1.5" marker-end="url(#j2rTrR)"/>'
  s += '<rect x="314" y="88" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="369" y="110" font-size="13" fill="#dc2626" text-anchor="middle">RAJGAD</text>'
  s += '<text x="314" y="148" font-size="12" fill="#dc2626">no variable holds it —</text>'
  s += '<text x="314" y="166" font-size="12" fill="#dc2626">discarded, then collected</text>'
  s += '<rect x="56" y="206" width="190" height="30" rx="6" fill="#dc2626"/>'
  s += '<text x="70" y="225" font-size="12" fill="#ffffff">prints: Rajgad</text>'
  s += '<text x="532" y="60" font-size="13" fill="#059669" font-weight="700">the fix — re-point the variable</text>'
  s += '<rect x="532" y="92" width="48" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="556" y="111" font-size="13" fill="#1e293b" text-anchor="middle">t</text>'
  s += '<text x="586" y="76" font-size="12" fill="#059669">assign the return</text>'
  s += '<line x1="580" y1="106" x2="636" y2="106" stroke="#059669" stroke-width="1.5" marker-end="url(#j2rTrG)"/>'
  s += '<rect x="640" y="88" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>'
  s += '<text x="695" y="110" font-size="13" fill="#1e293b" text-anchor="middle">RAJGAD</text>'
  s += '<path d="M 556 122 C 588 150 606 162 636 162" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#j2rTrF)"/>'
  s += '<rect x="640" y="144" width="110" height="36" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="695" y="166" font-size="13" fill="#94a3b8" text-anchor="middle">Rajgad</text>'
  s += '<text x="640" y="196" font-size="12" fill="#94a3b8">the original — never changed</text>'
  s += '<rect x="532" y="206" width="190" height="30" rx="6" fill="#059669"/>'
  s += '<text x="546" y="225" font-size="12" fill="#ffffff">prints: RAJGAD</text>'
  s += '</g></svg>'
  return s
}

function jav2RWorkSvg(): string {
  let s = '<svg viewBox="0 0 1012 220" role="img" aria-label="Count the work: the sorted km array with 301 found at midpoint index 2 in 1 binary comparison while linear search reads 412, 265 and 388 for 3 comparisons; selection sort turns the start array into the sorted array in 4 passes with 3 swaps; the recursive sum makes 5 calls — four sums and one base case — and the unwinds rebuild 1,520.">'
  s += '<defs>'
  s += '<marker id="j2rWoB" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#2563eb"/></marker>'
  s += '<marker id="j2rWoN" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker>'
  s += '<marker id="j2rWoG" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#059669"/></marker>'
  s += '</defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<line x1="354" y1="48" x2="354" y2="200" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<line x1="690" y1="48" x2="690" y2="200" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  s += '<text x="48" y="56" font-size="13" fill="#1e293b" font-weight="700">the search probes</text>'
  s += '<text x="48" y="80" font-size="12" fill="#334155">sorted km:</text>'
  const axs = [130, 169, 208, 247, 286]
  const avals = ['154', '265', '301', '388', '412']
  axs.forEach((x, i) => {
    const hot = i === 2
    s += `<rect x="${x}" y="88" width="37" height="32" fill="${hot ? '#059669' : '#e2e8f0'}" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="108" font-size="12" fill="${hot ? '#ffffff' : '#1e293b'}" text-anchor="middle">${avals[i]}</text>`
    s += `<text x="${x + 18}" y="136" font-size="12" fill="#64748b" text-anchor="middle">${i}</text>`
  })
  s += '<line x1="226" y1="60" x2="226" y2="84" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j2rWoB)"/>'
  s += '<text x="238" y="72" font-size="12" fill="#2563eb">target 301</text>'
  s += '<text x="48" y="162" font-size="12" fill="#059669">binary 301: 1 comparison</text>'
  s += '<text x="48" y="182" font-size="12" fill="#334155">linear 388: 3 comparisons</text>'
  s += '<text x="384" y="56" font-size="13" fill="#1e293b" font-weight="700">the sort passes</text>'
  s += '<text x="384" y="97" font-size="12" fill="#334155">start:</text>'
  const bxs = [432, 471, 510, 549, 588]
  const bstart = ['412', '265', '388', '154', '301']
  bxs.forEach((x, i) => {
    s += `<rect x="${x}" y="78" width="37" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="97" font-size="12" fill="#1e293b" text-anchor="middle">${bstart[i]}</text>`
  })
  s += '<line x1="508" y1="110" x2="508" y2="126" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rWoN)"/>'
  s += '<text x="522" y="122" font-size="12" fill="#334155">4 passes</text>'
  s += '<text x="384" y="151" font-size="12" fill="#334155">after:</text>'
  const bafter = ['154', '265', '301', '388', '412']
  bxs.forEach((x, i) => {
    s += `<rect x="${x}" y="132" width="37" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="${x + 18}" y="151" font-size="12" fill="#1e293b" text-anchor="middle">${bafter[i]}</text>`
  })
  s += '<text x="384" y="184" font-size="12" fill="#059669">4 passes · 3 swaps</text>'
  s += '<text x="720" y="56" font-size="13" fill="#1e293b" font-weight="700">the recursion stack</text>'
  const frames = [
    'call 1 — sum of 5 values',
    'call 2 — sum of 4 values',
    'call 3 — sum of 3 values',
    'call 4 — sum of 2 values',
    'call 5 — the base case'
  ]
  const fys = [74, 98, 122, 146, 170]
  fys.forEach((y, i) => {
    const base = i === 4
    s += `<rect x="720" y="${y}" width="230" height="20" fill="${base ? '#7c3aed' : '#e2e8f0'}" stroke="${base ? '#7c3aed' : '#94a3b8'}" stroke-width="1"/>`
    s += `<text x="730" y="${y + 14}" font-size="12" fill="${base ? '#ffffff' : '#1e293b'}">${frames[i]}</text>`
  })
  s += '<line x1="962" y1="180" x2="962" y2="80" stroke="#059669" stroke-width="1.5" marker-end="url(#j2rWoG)"/>'
  s += '<text x="720" y="206" font-size="12" fill="#059669">the unwinds rebuild 1,520 — 5 calls</text>'
  s += '</g></svg>'
  return s
}

export const blocks2Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 3 is “Objects and Classes”, and its first item is the constructor census: a class names a type of object, and a constructor is the specially-named block that initialises one — new Member("Asha", 2400) builds a Member on the heap and returns its address, which is why the variable on the left is a reference and not a container. The census counts more than one way to be born: Effective Java made the static factory famous, a named class method that hands out instances instead of the constructor, and chapter 3 weighs the two against each other. The roster’s columns — name, age, city, tier, fee, km — are about to become fields, the named slots inside each object.'
  },
  {
    kind: 'para',
    text: 'The second item is the pair this unit already armed you for: equals and hashCode, proved inseparable. The == versus equals split of lesson 2.3 was the preview — chapter 3 shows that overriding equals without hashCode breaks every hash-based collection, because two objects that claim to be equal must also agree on their hash code. The third item is records: the data carrier’s honest answer, a class whose fields, constructor, equals and hashCode the compiler writes — the roster as a record is a handful of honest lines instead of a page of boilerplate. The fourth item is packages and JARs: the namespace discipline that keeps classes organised on disk and ships them as one archive. Four items — constructors, equals and hashCode, records, packages — the doorstep census.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two worlds finally meet',
    text: 'Chapter 2 gave every non-primitive value a costume — strings, arrays. Chapter 3 removes the costume: the roster becomes Member objects, the trails become Trail objects, and the arrays of references become arrays of objects with behaviour. The primitives stay exactly as they were — int, boolean, char, the value world keeps its eight citizens — while everything else becomes a class instance. That is the meeting this unit spent five lessons walking toward.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in five lines — a taste of chapter 3',
    lines: [
      { code: 'class Member {', note: 'A class names a type of object — chapter 3’s opening move.' },
      { code: '  String name; int fee;', note: 'Two fields: a reference and a value — both worlds inside one type.' },
      { code: '  Member(String name, int fee) { this.name = name; this.fee = fee; }', note: 'The constructor: the initialiser that runs at birth.' },
      { code: '}', note: 'The class closes; the type Member now exists.' },
      { code: 'Member asha = new Member("Asha", 2400);', note: 'new builds the object on the heap; asha holds its address — the reference world kept.' }
    ],
    note: 'Nothing here is new machinery. It is the reference world of lesson 2.1 given a name: asha does not hold a member, it holds the address of one — and the fee inside the object is still a plain int, the value world unchanged inside the object world.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — here five stations on one trail, each with its law and witness, redrawn from memory on day 6.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output, walking every line — this chapter’s signature question.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law and asks which law it is — won by naming the law each line relies on.' },
      { term: 'count-the-work', def: 'The exam shape that asks how many comparisons, probes, passes or calls — won by stating array, case and count in that order.' },
      { term: 'the doorstep', def: 'The first threshold of the next chapter: chapter 3’s census of constructors, equals and hashCode, records, and packages.' }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one vocabulary, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time; and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club stores each member’s annual fee in an int variable and each member’s name in a String variable. According to the two-worlds law of lesson 2.1, what do the two variables actually hold?',
        options: [
          'Both variables hold their contents directly — the fee variable holds a number, the name variable holds the letters of the name.',
          'The fee variable holds the number itself; the name variable holds the address of a String object on the heap.',
          'The fee variable holds the address of a number object; the name variable holds the letters directly.',
          'Both variables hold addresses, because in Java every value is an object of some class.',
          'The fee variable holds a number; the name variable holds a char array that the program may edit in place.'
        ],
        answer: 1,
        explain: 'The two-worlds law splits storage exactly this way: an int is a primitive, so the fee variable holds the value 2,400 itself, while a String is a reference type, so the name variable holds the address of an object living on the heap. Option 0 is the classic beginner picture and fails on the second half — no String variable ever holds letters. Option 2 inverts the two worlds. Option 3 is false for Java specifically: the 8 primitive types are not objects, which is precisely why the language has two worlds rather than one. Option 4 fails twice — the variable holds a reference rather than the characters, and strings are immutable, so nothing can edit a name in place.'
      },
      {
        q: "The condition tier == 'G' && km > 350 is tested against every roster member. Which report of the outcome and the evaluation order is honest?",
        options: [
          'Asha and Esha pass, because both are guides and the club only tests guides.',
          'Asha and Chetan pass, because Chetan’s 388 exceeds the 350 threshold.',
          'Nobody passes, because && demands that both sides be false.',
          'Asha alone passes; Esha is rejected at the tier test, which never even looks at her 301.',
          'Asha alone passes; Esha reaches the km test and fails it at 301, while the three non-guides fail at the tier test with the km test never evaluated.'
        ],
        answer: 4,
        explain: 'The pinned walk found Asha alone: her tier is G and her 412 exceeds 350, so both sides of the && hold. Esha is also a guide, so her first test is true and the && must evaluate the second — 301 > 350 is false, and she is rejected at the km test, exactly as option 4 reports. Option 0 forgets that being a guide is not enough — the km test must also hold. Option 1 forgets the first test: Chetan is tier M, so the short-circuit rejects him before his 388 is ever consulted. Option 2 states the wrong meaning of &&, which demands both sides true, not false. Option 3 misreports Esha’s failure point — the short-circuit skips the right-hand side only when the left-hand side is false, and hers is true, so her 301 is very much looked at.'
      },
      {
        q: 'In the trips matrix — 3 trails by 2 years, with rows {7, 5}, {2, 4} and {2, 3} — what is trips[0][1], and what is the grand total of all six cells?',
        options: [
          'trips[0][1] is 7 and the grand total is 23.',
          'trips[0][1] is 5 and the grand total is 12.',
          'trips[0][1] is 5 and the grand total is 23.',
          'trips[0][1] is 2 and the grand total is 11.',
          'trips[0][1] is 4 and the grand total is 23.'
        ],
        answer: 2,
        explain: 'Row 0 is Kalsubai’s pair {7, 5}, and column index 1 is the 2026 year, so trips[0][1] is 5 — the Kalsubai 2026 count. The grand total sums all six cells: the row sums are 12, 6 and 5, or equivalently the column sums are 11 for 2025 and 12 for 2026, and both roads reach 23. Option 0 reads the wrong column — 7 is trips[0][0], the 2025 cell. Option 1 stops at the 2026 column census: 12 is one column, not the whole grid. Option 3 quotes trips[1][0] — Rajgad’s 2025 count, 2 — and the 2025 column sum, 11, mixing one cell and one column. Option 4 quotes trips[1][1], Rajgad’s 2026 count of 4, and gets the total right — but a half-right option is still a wrong answer, which is exactly how multiple-choice traps are built.'
      },
      {
        q: 'Binary search hunts 301 on the sorted ledger {154, 265, 301, 388, 412}, and linear search hunts 388 on the unsorted ledger {412, 265, 388, 154, 301}. What are the two comparison counts?',
        options: [
          'Binary needs 1 comparison — the first midpoint is the target; linear needs 3 comparisons.',
          'Binary needs 2 comparisons, because 154 must be ruled out first; linear needs 3.',
          'Binary needs 3 comparisons — the array must be fully walked; linear needs 1.',
          'Binary needs 5 comparisons and linear needs 5 — both must touch every cell once.',
          'Binary needs 1 and linear needs 1, because both targets sit at lucky positions.'
        ],
        answer: 0,
        explain: 'The sorted ledger’s middle index is 2, and the cell there holds exactly 301, so binary search hits on its first probe — 1 comparison. Linear search reads 412, then 265, then 388 at index 2 — 3 comparisons. Option 1 borrows the 154 story: hunting 154 does cost binary search 2 probes (mid 2 reads 301, go left, mid 0 reads 154), but 301 is the lucky midpoint hit. Option 2 confuses binary search with a full walk — halving never touches every cell, which is the entire point of the precondition. Option 3 describes a linear worst case that neither hunt reaches — linear stops at the find, and 388 sits at index 2. Option 4 is half lucky: the binary hit is genuine, but only 412 at index 0 is the 1-comparison best case for linear search on this ledger.'
      },
      {
        q: 'This unit ends at a doorstep. Which census belongs to chapter 3, “Objects and Classes”, as this review hands the trail over?',
        options: [
          'The 8 primitive types and their widths, from byte at 8 bits to long at 64 bits.',
          'The 5 selection forms and the 4 loop forms, with the short-circuit gates.',
          'Constructors, equals and hashCode, records, and packages.',
          'Searching, sorting and recursion — the algorithmic spine.',
          'The IO census: Scanner on System.in, println, and printf with its format codes.'
        ],
        answer: 2,
        explain: 'The doorstep census is four items: constructors — with the static factory alternative — equals and hashCode proved inseparable, records as the honest data carrier, and packages with JARs; that is option 2, exactly as the week plan’s final banner states it. Option 0 recites lesson 2.1’s primitive census, which stays behind as the value world. Option 1 recites 2.2’s control census, and option 3 recites 2.5’s algorithm census — both are this unit’s property and already closed. Option 4 recites 2.4’s IO census, which chapter 3 does not reopen. The doorstep is specifically the object world’s furniture: how objects are born, how they are compared, how they are carried and how they are shipped.'
      }
    ]
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'An exam paper prints four lines: the integer quotient and the remainder of 7 divided by 2, the double sum 0.1 + 0.2, and the cast (byte) 200. Predict the four printed lines, and name the law each line demonstrates.',
            solution: [
              'Take the two integer operands first: 7 and 2 are both int literals, so 7 / 2 uses integer division, which truncates toward zero and never rounds.',
              'So, the first line prints 3 and the second prints 1, because 7 % 2 is the remainder after the quotient is taken — 3 × 2 = 6, and 7 − 6 = 1.',
              'Now, the double world: neither 0.1 nor 0.2 has an exact binary form, so their sum prints 0.30000000000000004 — the standing reason never to test doubles with ==.',
              'Check the cast last: (byte) 200 keeps only the low 8 bits of 200, which wraps to −56 — the same odometer law that rolls the int maximum 2,147,483,647 over to the minimum.',
              'Hence the four lines are 3, 1, 0.30000000000000004 and −56 — truncation, remainder, binary honesty, the 8-bit wrap.'
            ],
            answer: '3 · 1 · 0.30000000000000004 · −56 — each line one pinned law of lesson 2.1.'
          },
          {
            q: 'The club walks the fee ledger {2,400, 1,800, 2,000, 1,800, 2,400} through an accumulator loop that starts at 0 and adds one fee per iteration. Trace the accumulator through all five iterations and state the printed sum.',
            solution: [
              'Take the accumulator total at 0 before the loop body has ever run — the running total held in a variable.',
              'So, the five iterations add 2,400, then 1,800, then 2,000, then 1,800, then 2,400 — the ledger walks 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400.',
              'Now, check the pattern behind the numbers: the two guides Asha and Esha both pay 2,400, the two trekkers Bala and Divya both pay 1,800, and Chetan pays the 2,000 between them — the census is 2,400 + 1,800 + 2,000 + 1,800 + 2,400.',
              'Check the shape as well: five iterations, five fees, one accumulator — the classic for with init, test and update in three slots.',
              'Hence the printed sum is 10,400, traced honestly cell by cell.'
            ],
            answer: '10,400 — traced 0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400.'
          },
          {
            q: 'A program holds the trail name Rajgad in a String variable t, calls toUpperCase on it, ignores the returned value, and prints t. What does it print, what happened to the returned object, and what one-line change prints RAJGAD instead?',
            solution: [
              'Take the variable t pointing at the string object holding Rajgad — the original, which the immutability contract says can never change.',
              'So, the toUpperCase call evaluates and returns a NEW string object holding RAJGAD — but the ignored return is assigned to nothing, so no variable holds it and it becomes garbage.',
              'Now, the print asks t what it holds — and t still points at the untouched original Rajgad.',
              'Check the fix: assign the return back, so the variable t re-points to the new RAJGAD object — exactly the side-by-side picture in the figure below.',
              'Hence the original program prints Rajgad; the fixed one prints RAJGAD.'
            ],
            answer: 'The trap prints Rajgad; only re-pointing t to the returned new string prints RAJGAD.',
            figures: [
              {
                caption: 'The mutation-ignored trap walked: left — the ignored return creates a discarded RAJGAD object that no variable holds, so t keeps Rajgad and prints Rajgad; right — assigning the return re-points t to RAJGAD and prints RAJGAD.',
                svg: jav2RTraceSvg()
              }
            ]
          },
          {
            q: 'Walk the km ledger {412, 265, 388, 154, 301} once with a single loop and report the aggregate census — the sum, the mean, the maximum and the minimum — naming which member owns each extreme.',
            solution: [
              'Take the five values in index order: 412 is Asha at index 0, 265 is Bala, 388 is Chetan, 154 is Divya at index 3, and 301 is Esha at index 4.',
              'So, the running sum climbs 412 → 677 → 1,065 → 1,219 → 1,520 — five additions on one accumulator.',
              'Now, the mean divides by the count in the double world: 1,520 / 5 = 304.0 — the .0 only survives if the division leaves the int world.',
              'Check the extremes: 412 is the maximum and belongs to Asha, while 154 is the minimum and belongs to Divya.',
              'Hence the census is sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya).'
            ],
            answer: 'Sum 1,520 · mean 304.0 · max 412 (Asha) · min 154 (Divya).'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read the trips matrix — 3 trails by 2 years, rows Kalsubai {7, 5}, Rajgad {2, 4}, Harishchandragad {2, 3} — and report the three row sums, the two column sums, and the grand total, showing both roads to the grand total.',
            solution: [
              'Take the matrix as drawn: rows are trails, columns are years, and every cell is reached as trips[row][column].',
              'So, the row sums add each trail’s two years: Kalsubai 7 + 5 = 12, Rajgad 2 + 4 = 6, Harishchandragad 2 + 3 = 5.',
              'Now, the column sums add down the years instead: the 2025 column is 7 + 2 + 2 = 11 and the 2026 column is 5 + 4 + 3 = 12 — the chapter 1 pin held.',
              'Check the grand total both ways: 12 + 6 + 5 = 23 across the rows, or 11 + 12 = 23 across the columns — row-major and column-major walk the same six cells in two orders.',
              'Hence rows 12, 6 and 5; columns 11 and 12; grand total 23.'
            ],
            answer: 'Row sums 12, 6, 5; column sums 11 (2025) and 12 (2026); grand total 23 either road.'
          },
          {
            q: 'Three String variables are built: a and b both hold the literal Kalsubai, and c is built with new String from the same characters. State the verdicts of a == b, a == c and a.equals(c), and explain each verdict from the pool law.',
            solution: [
              'Take a and b first: two equal string literals intern to ONE object in the pool, so a and b hold the same address.',
              'So, a == b is true — the reference comparison finds one address behind two names.',
              'Now, c is different: new String always builds a fresh object off the pool, so a == c is false even though every character matches.',
              'Check the content question: a.equals(c) compares the characters and is true — equals is the content test, == the identity test, and that split is the standing trap of the string world.',
              'Hence a == b true, a == c false, a.equals(c) true — identity versus content, decided by the pool.'
            ],
            answer: 'a == b is true · a == c is false · a.equals(c) is true — the pool interns literals, new String does not.'
          },
          {
            q: 'On the sorted ledger {154, 265, 301, 388, 412}, binary search hunts 301; on the unsorted ledger {412, 265, 388, 154, 301}, linear search hunts 154. Count the comparisons for each hunt, and state the precondition that separates the two searches.',
            solution: [
              'Take the sorted hunt first: the interval is the whole five cells, so the first midpoint is index 2.',
              'So, the probe at index 2 reads 301 — the target itself — and the search stops after 1 comparison.',
              'Now, the linear hunt on the unsorted ledger: 154 is compared against 412, then 265, then 388, then 154 — found at index 3 after 4 comparisons.',
              'Check the asymmetry: 412 would have been the linear best case at 1 comparison, and 154 sits one cell short of the worst — linear work grows with position, and only the find stops it.',
              'Hence binary needs 1 comparison — the lucky midpoint hit — linear needs 4, and binary’s precondition is the sorted array: without it, the halving logic has no meaning.'
            ],
            answer: 'Binary 1 comparison · linear 4 — and binary search is legal only on a sorted array.'
          },
          {
            q: 'A club program walks the km ledger with a loop whose test reads i <= km.length and prints km[i] on each pass. Find the bug, name the exact exception and the iteration that fires it, and give the one-character fix.',
            solution: [
              'Take the array’s honest size law: km has length 5, created fixed, with legal indices 0 through 4 — an array’s length never changes after creation.',
              'So, the loop’s five correct passes print 412, 265, 388, 154 and 301 — but the inclusive test demands one more iteration at i = 5.',
              'Now, km[5] is one step past the fence: Java checks the index against the length at every access and throws ArrayIndexOutOfBoundsException on that sixth pass.',
              'Check the fix: the test must read i < km.length — the strict inequality walks exactly the five legal cells, the standing off-by-one cure.',
              'Hence the bug is the inclusive bound: five lines print, then the sixth pass throws; the fix replaces <= with <.'
            ],
            answer: 'km[5] throws ArrayIndexOutOfBoundsException on the sixth pass; the fix is the strict test i < km.length.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Audit the algorithmic spine in one sitting: how many comparisons does linear search need to find 388, how many probes does binary search need to find 301 on the sorted ledger, how many passes and how many swaps does selection sort make on the five-value ledger, and how many calls does the recursive sum make?',
            solution: [
              'Take each count from its pinned walk: linear search for 388 starts at index 0 and reads 412, 265, then 388 — 3 comparisons, found at index 2.',
              'So, binary search for 301 on the sorted ledger {154, 265, 301, 388, 412} probes the midpoint index 2 first and hits immediately — 1 comparison.',
              'Now, selection sort organises the ledger in 4 passes but only 3 of them swap: 154 swaps with 412, 301 swaps with 388, and 412 swaps with 388 — the 265 pass finds its minimum already in place.',
              'Check the recursion: the recursive sum makes 5 calls — four that split the ledger and one base case at the single remaining value — and the unwinds rebuild 1,520.',
              'Hence the audit reads 3 comparisons, 1 probe, 4 passes with 3 swaps, 5 calls — the whole algorithmic census on one plate, drawn below.'
            ],
            answer: '3 comparisons · 1 probe · 4 passes with 3 swaps · 5 calls.',
            figures: [
              {
                caption: 'The count-the-work plate: binary search hits 301 at midpoint index 2 in 1 comparison while linear search reads three cells for 388; selection sort finishes in 4 passes with 3 swaps; the recursive sum makes 5 calls and unwinds to 1,520.',
                svg: jav2RWorkSvg()
              }
            ]
          },
          {
            q: 'The club joins the three trail names into one line — Kalsubai, Rajgad, Harishchandragad — with a comma and a space after each of the first two names, using a loop. State the plan as five append steps, give the length of the final line, and compare what the naive + loop discards against what one StringBuilder does.',
            solution: [
              'Take the join plan as the builder lesson framed it: three names and two separators, appended one after another — five append steps in all.',
              'So, the final line runs 8 + 2 + 6 + 2 + 16 = 34 characters, because Kalsubai measures 8, each separator is a comma and a space, Rajgad measures 6, and Harishchandragad measures 16.',
              'Now, the naive + world pays the immutability price five times: every concatenation builds a NEW string and throws the previous one away — 5 discarded temporaries on the garbage rail.',
              'Check the builder world: ONE StringBuilder takes the five appends in place — the carrier grows, nothing is discarded, and the join is the honest cure whenever concatenation lives in a loop.',
              'Hence the line Kalsubai, Rajgad, Harishchandragad is 34 characters long; the naive loop leaves five discarded temporaries, the builder leaves one growing carrier.'
            ],
            answer: '34 characters — five appends on one builder against 5 discarded temporaries in the naive + loop.'
          },
          {
            q: 'The unit closes at a doorstep. Name the four items of chapter 3’s census, match each to a pinned witness already owned from unit 2, and state the reading strategy for each of the unit’s three exam shapes.',
            solution: [
              'Take the doorstep census as named: constructors, equals and hashCode as an inseparable pair, records, and packages — four items, the threshold of chapter 3.',
              'So, match the pair first: the == versus equals split on strings is the trap chapter 3 resolves by proving equals and hashCode inseparable — two objects claiming equality must agree on their hash code.',
              'Now, match the rest: the roster’s typed columns — name, age, city, tier, fee, km — are exactly the fields a constructor initialises and a record carries honestly, and the String[] of names is the reference array that becomes an array of Member objects; packages then give those classes their namespace.',
              'Check the craft against the plate below: predict the output by walking every line, find the bug by naming the law each line relies on, count the work by counting probes, passes and calls honestly.',
              'Hence the four items stand matched — constructors to the typed columns, equals and hashCode to the string trap, records to the data carrier, packages to the namespace — and each exam shape has its strategy.'
            ],
            answer: 'Constructors · equals and hashCode · records · packages — each anticipated by a pinned witness, each exam shape with its strategy.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk every line), find the bug (name the law), count the work (probes, passes, calls) — each with its standing traps from this unit.',
                svg: jav2RCraftSvg()
              }
            ]
          }
        ]
      }
    ]
  }
]
