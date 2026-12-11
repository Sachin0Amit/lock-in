import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BATTERY BENCH: the census as three benches —   */
/* bench 1 the four predict-the-output walks, bench 2 the eight       */
/* find-the-bug traps, bench 3 the six recognition families — every   */
/* card naming its unit and its pinned witness.                       */
/* ------------------------------------------------------------------ */

function jav92BatterySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 556" role="img" aria-label="The battery bench: three benches of question cards. Bench one, predict the output, four cards: the constructor order, static counter 5; the dispatch, 1,920 through the override; the erasure verdict, java.util.ArrayList for both lists; the close order, reverse close plus the suppressed rider. Bench two, find the bug, eight cards in two rows of four: the empty catch, ch.5, EJ 77; the forgotten close, ch.5; the for-each remove, ch.6; the mutable key, ch.6; the this-escape, ch.7; the blind Optional get, ch.8; the null-returning find, ch.8; the exposure bug, ch.8. Bench three, recognition, six cards in two rows of three: override vs overload, the signature decides; checked vs unchecked, catch or declare; the O-table, get O(1), contains O(1), TreeMap O(log n); PECS, producer extends, consumer super; happens-before, the five rules; concurrent collections, the three families. The footer strip: every card was shipped in a unit — the census only re-bills it.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the three benches — every card drawn from a shipped unit</text>`)

  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  // Bench 1 — the predict-the-output bench
  parts.push(`<rect x="20" y="40" width="760" height="118" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="62" ${F} font-size="13" font-weight="600" fill="#2563eb">BENCH 1 · PREDICT THE OUTPUT — four walks, answered cold</text>`)
  const bench1 = [
    ['the constructor order', 'static counter · 5'],
    ['the dispatch', '1,920 through the override'],
    ['the erasure verdict', 'java.util.ArrayList · both'],
    ['the close order', 'reverse close · suppressed rider'],
  ]
  for (let i = 0; i < bench1.length; i++) {
    const x = 36 + i * 185.33
    parts.push(`<rect x="${x}" y="74" width="172" height="66" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 86}" y="99" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench1[i][0]}</text>`)
    parts.push(`<text x="${x + 86}" y="121" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench1[i][1]}</text>`)
  }

  // Bench 2 — the find-the-bug bench
  parts.push(`<rect x="20" y="172" width="760" height="144" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="194" ${F} font-size="13" font-weight="600" fill="#d97706">BENCH 2 · FIND THE BUG — eight traps, eight one-line fixes</text>`)
  const bench2 = [
    ['the empty catch', 'ch.5 · EJ 77'],
    ['the forgotten close', 'ch.5'],
    ['the for-each remove', 'ch.6'],
    ['the mutable key', 'ch.6'],
    ['the this-escape', 'ch.7'],
    ['the blind Optional get', 'ch.8'],
    ['the null-returning find', 'ch.8'],
    ['the exposure bug', 'ch.8'],
  ]
  for (let i = 0; i < bench2.length; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 36 + col * 185.33
    const yy = 206 + row * 54
    parts.push(`<rect x="${x}" y="${yy}" width="172" height="46" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 86}" y="${yy + 20}" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench2[i][0]}</text>`)
    parts.push(`<text x="${x + 86}" y="${yy + 38}" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench2[i][1]}</text>`)
  }

  // Bench 3 — the recognition bench
  parts.push(`<rect x="20" y="330" width="760" height="144" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="352" ${F} font-size="13" font-weight="600" fill="#7c3aed">BENCH 3 · RECOGNIZE — six families of law questions</text>`)
  const bench3 = [
    ['override vs overload', 'the signature decides'],
    ['checked vs unchecked', 'catch or declare'],
    ['the O-table', 'O(1) · O(1) · O(log n)'],
    ['PECS', 'producer extends · consumer super'],
    ['happens-before', 'the five rules'],
    ['concurrent collections', 'the three families'],
  ]
  for (let i = 0; i < bench3.length; i++) {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 36 + col * 247.33
    const yy = 364 + row * 54
    parts.push(`<rect x="${x}" y="${yy}" width="234" height="46" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 117}" y="${yy + 20}" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench3[i][0]}</text>`)
    parts.push(`<text x="${x + 117}" y="${yy + 38}" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench3[i][1]}</text>`)
  }

  // the law strip
  parts.push(`<rect x="20" y="490" width="760" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="510" text-anchor="middle" ${F} font-size="13" fill="#ffffff">every card was shipped in a unit — the census only re-bills it</text>`)
  parts.push(`<text x="400" y="530" text-anchor="middle" ${F} font-size="13" fill="#ffffff">predict · find · recognize — the three dialects of the registers</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92b: Block[] = [
  {
    kind: 'para',
    text: 'The second card on the bench is the dispatch, and it is the shortest walk in the battery. A variable of the parent type holds a child object, an overridden method is called through it, and the question is what the console shows. The two-sided law from ch. 4 decides it in one breath: the compiler checks the call against the variable’s declared type — the method must exist on Member — while dispatch prices the call on the actual object on the heap — the Guide override runs. The card’s fragment and its verdict follow.',
  },
  {
    kind: 'algorithm',
    title: 'The dispatch card — a Member variable, a Guide object, one call',
    lines: [
      { code: 'public class Member {', note: 'the parent — the filed fee lives here' },
      { code: '  private int fee;', note: '2,400 for a guide year — set at construction' },
      { code: '  int annualFee() { return fee; }', note: 'the parent door — answers the filed fee' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Guide extends Member {', note: 'the child — one bloodline up' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'the five-fact door' },
      { code: '    super(name, age, city, \'G\', fee, km);', note: 'the Guide class confers the G tier itself' },
      { code: '  }', note: '' },
      { code: '  @Override int annualFee() { return super.annualFee() * 4 / 5; }', note: 'the guide discount — 80 percent, exact in integers' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: '// the card’s two lines:', note: '' },
      { code: 'Member m = new Guide("Asha", 34, "Pune", 2400, 412);', note: 'a Member variable holding a Guide' },
      { code: 'System.out.println(m.annualFee());', note: 'the question: which door answers?' },
    ],
    note: 'The override multiplies by four and divides by five — exact integer arithmetic that lands the pinned witness: $2,400 \\times 0.8 = 1,920$. The fee FIELD still holds the filed 2,400; construction never re-prices a fact. The override is a method, and methods answer per call.',
  },
  {
    kind: 'table',
    caption: 'The dispatch verdict — one call, two types, one console line. The compiler’s side and the JVM’s side agree to differ.',
    head: ['The line', 'The compiler checks', 'The object answers', 'The console'],
    rows: [
      [
        'Member m = new Guide("Asha", 34, "Pune", 2400, 412); then m.annualFee()',
        'that Member has an annualFee() method — the call must compile against the declared type',
        'the Guide override runs — dispatch follows the heap object, not the variable',
        '1920',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The verdict generalizes across the whole roster. Run the same call on both guides and the override answers twice: Asha 1,920 and Esha 1,920, a combined 3,840 against the 4,800 the two would pay at full price. Run it on the three plain members and the parent door answers the filed fees: 1,800, 2,000, 1,800. The census row carries the short form — 1,920 through the override — because that is the number the register prints and the number the candidate must produce cold. The full renewal ledger the dispatch produces, 9,440 across five members, was ch. 4’s own worked census; the register only ever asks for one line of it.',
  },
  {
    kind: 'para',
    text: 'The third card is the erasure verdict, and it is the one card whose answer surprises everyone the first time. Two lists of two different element types are asked their class at run time, and the question is what prints. Ch. 4’s two-sided honesty decides it: the compiler knows the difference between a shelf of Trail and a shelf of Member — it checks every add at the boundary and refuses the wrong cargo — but the type argument is a compile-time label, not a runtime fact. Erasure strikes it through before the program ever runs.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure card — two shelves, one runtime question',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'the 3-trail shelf' },
      { code: 'trails.add(kalsubai);   trails.add(harishchandragad);   trails.add(rajgad);', note: 'three trails aboard — Trail cargo, checked at the boundary' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'the 5-member shelf of the same census' },
      { code: 'members.add(asha);   // then Bala, Chetan, Divya, Esha — five aboard', note: 'Member cargo, checked the same way' },
      { code: 'System.out.println(trails.getClass());', note: 'ask the trail shelf its class at run time' },
      { code: 'System.out.println(members.getClass());', note: 'ask the member shelf the same question' },
    ],
    note: 'The question is put to the objects themselves, after erasure has done its work — so both answers come from the one class the two shelves share. Predict before running: the element types are gone, and only the raw container class remains to answer.',
  },
  {
    kind: 'table',
    caption: 'The erasure verdict — both console lines, read cold. The compiler knew the difference; the JVM cannot.',
    head: ['The question put', 'The console line'],
    rows: [
      ['trails.getClass()', 'class java.util.ArrayList'],
      ['members.getClass()', 'class java.util.ArrayList'],
    ],
  },
  {
    kind: 'para',
    text: 'Both lines print the same class, because at run time both shelves ARE the same class — java.util.ArrayList — and the elements inside are plain Object references. That is the erasure verdict, and the register prices it in exactly this shape: two lists, one runtime identity. The second half of the card is the honest follow-up — the checks were real, they simply happened earlier. The compiler refuses trails.add(asha) at the boundary, before any code runs; the runtime then carries no memory of the refusal’s reason. The candidate who can hold both halves at once — compile-time checking, runtime forgetting — owns the card.',
  },
  {
    kind: 'para',
    text: 'The fourth card is the close-order walk, and it is ch. 5’s discipline shipped as one fragment: two resources in one try-with-resources header, a body that throws, and a close that throws too. The header’s law is short — resources are closed in the REVERSE of their creation order — and the rider law completes it: when the body throws the primary and a close throws as well, the close’s exception is not lost and not primary; it rides alongside as a suppressed exception, carried out by getSuppressed()[0].',
  },
  {
    kind: 'algorithm',
    title: 'The close-order card — two resources, two throws, one caller',
    lines: [
      { code: 'try (var rosterIn = new Scanner(Path.of("roster.txt"));', note: 'resource A — opened FIRST, closed LAST' },
      { code: '     var auditOut = new AuditWriter(Path.of("audit.txt"))) {', note: 'resource B — opened SECOND, closed FIRST' },
      { code: '  while (rosterIn.hasNextLine()) {', note: 'the copy loop — roster lines into the audit log' },
      { code: '    auditOut.writeLine(rosterIn.nextLine());', note: '' },
      { code: '  }', note: '' },
      { code: '  throw new IOException("ledger torn");', note: 'the body throws the PRIMARY' },
      { code: '} catch (IOException ex) {', note: 'the caller’s arm — which story arrives here?' },
      { code: '  System.out.println(ex.getMessage());', note: 'ledger torn — the primary propagates' },
      { code: '  System.out.println(ex.getSuppressed()[0].getMessage());', note: 'log jam — the close’s rider, carried alongside' },
      { code: '}', note: '' },
    ],
    note: 'AuditWriter is the club’s own AutoCloseable from ch. 5 — and its close throws IOException("log jam") on this card. On the way out of the body, B is closed first (its exception is suppressed), then A (clean). The caller catches one primary and finds one rider: both stories reach the log.',
  },
  {
    kind: 'table',
    caption: 'The close-order timeline — opened A then B, closed B then A, the rider carried alongside the primary at every step.',
    head: ['Step', 'What happens', 'The exception story'],
    rows: [
      ['1', 'roster.txt opened (A)', 'no story yet'],
      ['2', 'audit.txt opened (B)', 'no story yet'],
      ['3', 'the body throws IOException("ledger torn")', 'the PRIMARY is on its way out'],
      ['4', 'B is closed FIRST — its close throws IOException("log jam")', 'the rider: suppressed, riding alongside'],
      ['5', 'A is closed SECOND — its close is clean', 'nothing added'],
      ['6', 'the caller’s arm runs', 'ledger torn printed; getSuppressed()[0] carries log jam'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The four verdicts are short — the walk is the answer',
    text: 'Look at what the battery’s four cards actually print: 1920; class java.util.ArrayList, twice; ledger torn with log jam riding alongside; and the constructor card’s seven lines ending count 5. The verdicts are one line each — the marks are not in them. The marks live in the walk that produces them: the super rung before the child rung, the heap object over the declared type, the erased runtime over the checked boundary, the reverse close over the creation order. Practise the walk until the verdict falls out of it; a memorized verdict fails the first time a register re-dresses the card, and an owned walk never does.',
  },
  {
    kind: 'heading',
    text: 'The find-the-bug battery: eight traps, eight one-line fixes',
  },
  {
    kind: 'para',
    text: 'The second bench changes the dialect. A find-the-bug card hands you a fragment that compiles — every trap on this bench is legal Java — and a symptom: an exception at run time, a wrong number, a silent failure. The answer has exactly two parts: NAME the trap, and WRITE the fix, and the fix is one line on every card on this bench. There is no partial credit for recognizing the smell without the cure; the registers and the craft agree on this one, because a bug you can name but not fix is a bug you still have.',
  },
  {
    kind: 'figure',
    caption: 'The battery bench — the census as three benches of question cards. Bench 1 (blue): the four predict-the-output walks with their witnesses. Bench 2 (amber): the eight find-the-bug traps, each card carrying its unit. Bench 3 (violet): the six recognition families with their one-line laws. The footer strip states the bench law: every card was shipped in a unit — the census only re-bills it.',
    svg: jav92BatterySvg(),
  },
  {
    kind: 'para',
    text: 'The traps are spread across the book the way the registers spread them — no unit owns the bench. Chapter 5 shipped the exception-discipline pair: the empty catch, which the craft counsel priced at its own item 77, and the forgotten close, the leak the old way could not prevent. Chapter 6 shipped the container-discipline pair: the for-each remove and the mutable key. Chapter 7 shipped the publication trap: the this-escape. Chapter 8 shipped the absence pair and the exposure bug: the blind Optional get, the null-returning find, and the mutable list that walked out through a getter. Walk them pair by pair, trap and fix together.',
  },
  {
    kind: 'algorithm',
    title: 'The robustness pair — the empty catch and the forgotten close (unit ch.5)',
    lines: [
      { code: '// TRAP 1 — the empty catch', note: 'the symptom: the roster read fails and nothing is said' },
      { code: 'try { readRoster(); } catch (IOException e) { }', note: 'compiles, runs, fails in silence — the story dies in the braces' },
      { code: '// FIX 1 — log it and rethrow it: never ignore an exception', note: 'the craft counsel’s item 77, priced as one honest line' },
      { code: 'try { readRoster(); }', note: '' },
      { code: 'catch (IOException e) { log.log(Level.SEVERE, "roster read failed", e); throw e; }', note: 'the failure reaches the log AND the caller' },
      { code: '', note: '' },
      { code: '// TRAP 2 — the forgotten close', note: 'the symptom: the file door never shuts — the leak' },
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'opened by hand…' },
      { code: 'readAll(in);   // and the method simply ends', note: 'no close anywhere — the old way’s first honest failure' },
      { code: '// FIX 2 — let the header own the close', note: 'try-with-resources: guaranteed on every exit path' },
      { code: 'try (var in2 = new Scanner(Path.of("roster.txt"))) { readAll(in2); }', note: 'closed even on the exception path — one line' },
    ],
  },
  {
    kind: 'para',
    text: 'The first pair fails on opposite sides of the same discipline. The empty catch catches too much: the exception is seized and then ignored, so the program continues in a state it no longer understands — the counsel’s own verdict is that this is tantamount to omitting the check, with one line of code as the whole difference. The forgotten close fails the other way: it never seizes anything, it simply leaves the door open behind it. The two fixes share a shape — move the responsibility somewhere it cannot be forgotten, whether into an honest rethrow or into the header that owns the close.',
  },
  {
    kind: 'algorithm',
    title: 'The container pair — the for-each remove and the mutable key (unit ch.6)',
    lines: [
      { code: '// TRAP 3 — the for-each remove', note: 'the symptom: ConcurrentModificationException, mid-loop' },
      { code: 'for (Member m : roster) {', note: 'the enhanced for hands out an iterator under the hood' },
      { code: '  if (m.getTier() == \'M\') roster.remove(m);', note: 'the list changed under the iterator’s feet' },
      { code: '}', note: 'the very next iterator ask detects the change — and throws' },
      { code: '// FIX 3 — the library’s own door, one line', note: '' },
      { code: 'roster.removeIf(m -> m.getTier() == \'M\');', note: 'Chetan removed — no exception, no iterator quarrel' },
      { code: '', note: '' },
      { code: '// TRAP 4 — the mutable key', note: 'the symptom: the entry is lost — the map denies it exists' },
      { code: 'Map<Trail, Integer> permitFees = new HashMap<>();', note: 'the trail itself is the key — placed by its hash code' },
      { code: 'permitFees.put(kalsubai, 500);', note: 'hashed into a bucket chosen by its fields' },
      { code: '// later: a draft-era setter changes kalsubai’s fee', note: 'the hash code changes with the field' },
      { code: 'System.out.println(permitFees.containsKey(kalsubai));', note: 'false — the entry sits in its OLD bucket, unreachable' },
      { code: '// FIX 4 — immutable keys', note: 'an object that cannot change cannot fall out of its bucket' },
    ],
  },
  {
    kind: 'para',
    text: 'The second pair is the container chapter’s twin warning: the structures are honest, but they trust you to keep your promises. The for-each remove breaks a promise the enhanced for made on your behalf — the hidden iterator expects the list it is walking, and a structural change mid-loop voids the contract at the very next question it asks. The mutable key breaks a promise the hash table depends on: the bucket was chosen by a hash code that the mutation silently changed, so the entry is not deleted — it is stranded, present in the map and unreachable by every lookup. The fixes are one line and one law respectively: removeIf for the loop, immutability for the key.',
  },
  {
    kind: 'algorithm',
    title: 'The publication pair — the this-escape and the exposure bug (units ch.7 and ch.8)',
    lines: [
      { code: '// TRAP 5 — the this-escape', note: 'the symptom: another thread reads a half-built object' },
      { code: 'public LedgerDesk(Registry r) {', note: 'the constructor begins' },
      { code: '  r.register(this);', note: 'this published BEFORE the body finishes — the registry may call at once' },
      { code: '  this.rows = new ArrayList<>();', note: 'the field is set AFTER publication — a reader can see null' },
      { code: '}', note: '' },
      { code: '// FIX 5 — publish after construction', note: 'a static factory builds first, registers last' },
      { code: 'public static LedgerDesk open(Registry r) {', note: '' },
      { code: '  var desk = new LedgerDesk();  r.register(desk);  return desk;', note: 'a fully built object walks out — never a half-built this' },
      { code: '', note: '' },
      { code: '// TRAP 6 — the exposure bug', note: 'the symptom: the caller’s 4th trail corrupts the census' },
      { code: 'private final List<Trail> trails = new ArrayList<>(List.of(kalsubai, harishchandragad, rajgad));', note: 'the club’s 3-trail census, private and final' },
      { code: 'public List<Trail> trails() { return trails; }', note: 'the LIVE list walks out — the caller holds the club’s own state' },
      { code: '// a caller:  catalog.trails().add(aFourthTrail);', note: '3 + 1 = 4 — the census quietly reads four' },
      { code: '// FIX 6 — the defensive copy', note: 'copy in, copy out' },
      { code: 'public List<Trail> trails() { return List.copyOf(trails); }', note: 'one line — the caller holds a copy, the census stays three' },
    ],
  },
  {
    kind: 'para',
    text: 'The third pair leaks in two directions. The this-escape leaks an unfinished object outward: the constructor hands this to a registry before the body has finished, and any reader — another thread, another desk, a callback fired at once — can observe the half-built state. The exposure bug leaks the club’s own state outward in a quieter way: the getter returns the live list, private and final though the field is, and every caller’s add lands directly in the club’s census. The final keyword never promised immutability; it promised one assignment, and the mutable list assigned once is still mutable. The fixes mirror the leaks: publish only after construction, and hand out copies, never the live state.',
  },
  {
    kind: 'algorithm',
    title: 'The absence pair — the blind Optional get and the null-returning find (unit ch.8)',
    lines: [
      { code: '// TRAP 7 — the blind Optional get', note: 'the symptom: NoSuchElementException, cold' },
      { code: 'Optional<Member> farid = findByName("Farid");', note: 'Farid is ch.3’s newcomer — NOT on the 5-member roster' },
      { code: 'Member m = farid.get();', note: 'BLIND: get() assumes presence — the empty Optional throws here' },
      { code: '// FIX 7 — take the honest door', note: 'or orElse(default) / ifPresent(…) — absence handled, never assumed' },
      { code: 'Member m = farid.orElseThrow(() -> new NoSuchElementException("no such member"));', note: 'one line, and the absence is now a story' },
      { code: '', note: '' },
      { code: '// TRAP 8 — the null-returning find', note: 'the symptom: NullPointerException at the caller’s desk' },
      { code: 'Member findByName(String name) {', note: '' },
      { code: '  for (Member m : roster) { if (m.getName().equals(name)) return m; }', note: 'the honest finds return here' },
      { code: '  return null;', note: 'the absence is INVISIBLE in the type — every caller must remember' },
      { code: '}', note: '' },
      { code: '// FIX 8 — return the Optional door: empty, never null', note: '' },
      { code: 'Optional<Member> findByName(String name) {', note: '' },
      { code: '  return roster.stream().filter(m -> m.getName().equals(name)).findFirst();', note: 'absence visible in the signature — the caller cannot forget' },
      { code: '}', note: '' },
    ],
  },
  {
    kind: 'para',
    text: 'The absence pair is one lesson wearing two coats. A method that returns null pushes the absence onto every caller, invisibly — the type says Member and the value says nothing, and the first caller who forgets to check pays with a NullPointerException at their own desk, far from the method that caused it. The blind get inverts the failure: the Optional door makes the absence visible, and then the caller kicks it shut with get(). The two fixes are the same fix — treat absence as a value the type can carry, and handle it at the point of call. Empty, never null; asked, never assumed.',
  },
  {
    kind: 'table',
    caption: 'The find-the-bug census — eight traps, eight symptoms, eight one-line fixes, every row carrying its unit.',
    head: ['The trap', 'Unit', 'The symptom', 'The one-line fix'],
    rows: [
      ['the empty catch', 'ch.5', 'the failure vanishes — silence where a story belongs', 'log it and rethrow it (the counsel’s item 77)'],
      ['the forgotten close', 'ch.5', 'the file door never shuts — the leak', 'move the resource into the try-with-resources header'],
      ['the for-each remove', 'ch.6', 'ConcurrentModificationException, mid-loop', 'roster.removeIf(…) — the library’s own door'],
      ['the mutable key', 'ch.6', 'the entry is stranded in its old bucket — lookups miss', 'immutable keys, or remove-mutate-reinsert'],
      ['the this-escape', 'ch.7', 'a reader sees the half-built object mid-construction', 'a static factory: build first, register last'],
      ['the blind Optional get', 'ch.8', 'NoSuchElementException on the empty', 'orElseThrow / orElse / ifPresent — never bare get()'],
      ['the null-returning find', 'ch.8', 'NullPointerException at the caller’s desk', 'return the Optional door — empty, never null'],
      ['the exposure bug', 'ch.8', 'the caller’s 4th trail corrupts the census: 3 + 1 = 4', 'the defensive copy — copy in, copy out'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Solve one card from each battery, cold',
    steps: [
      'Take the drill as the register sets it: three cards, three benches, no unit chips in view. Card one comes from the predict bench — Integer a = 100, Integer b = 100, Integer c = 200, Integer d = 200, then print a == b and c == d. Card two comes from the find-the-bug bench — a TrailCatalog whose trails() getter returns the live list, and a caller who adds a fourth trail. Card three comes from the recognition bench — which structure answers contains in O(1).',
      'So, card one: the two boxed 100s are served from the Integer cache — the shared object handed back for every value from −128 to 127 — so a == b compares one object with itself and prints true. The two boxed 200s stand outside the cache, so each boxing stamps a fresh object, and c == d compares two references that merely hold equal numbers: false.',
      'Now, card two: name the trap first — the exposure bug. The getter hands out the live list, the caller’s add lands in the club’s own census, and the next count reads 3 + 1 = 4 trails where the club shipped three. The one-line fix is the defensive copy — return List.copyOf(trails) — and the caller’s add now corrupts only the copy.',
      'Check card three: the recognition question is answered by the O-table, not by walking any code. ArrayList answers indexed get in O(1); TreeMap answers contains and put in O(log n) on the sorted keys; and HashSet answers contains in O(1) — the hash lands the question directly in one bucket. The answer is HashSet, cited by table, in one line.',
      'Hence the drill’s shape: the predict card was computed from the rungs, the bug card was named and fixed in one line, and the recognition card was answered from the table without a single run. Three dialects, one census — and every number used is a number the book already shipped.',
    ],
    answer: 'Card one prints true then false — the Integer cache serves −128 to 127. Card two is the exposure bug, fixed with the defensive copy: List.copyOf. Card three is HashSet — contains in O(1), straight from the O-table.',
  },
]
