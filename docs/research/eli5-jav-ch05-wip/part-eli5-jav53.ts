import type { Block, Lesson } from '../../src/data/library/types'
export const blocks53a: Block[] = [
  {
    kind: 'heading',
    text: 'The old answer: a naming pattern that lies',
  },
  {
    kind: 'para',
    text: 'Come back to the Sahyadri Trek Club of Pune. It was founded in 2016. It is ten seasons deep in club year 2026. Its software grew up right beside it. Lesson 5.1 priced the failure doors. You met the exception family, from Throwable down. You met the checked RefundDeniedException, which says no to a refund on departure day. And you met the ratings census, with its honest mean 4.2. Lesson 5.2 taught the resource discipline. The roster file roster.txt has five lines. Five fees sum to 10,400 rupees. You read the file the try-with-resources way, and it closes in the reverse order of opening. Now this lesson owns the chapter’s third and last question. It is the question the committee asks before any of that machinery runs. Which members may lead a trip? And here is the hard part. The answer must reach a running program. No human gets to sit and read every class aloud. The layer that carries such answers has a name worth learning cold. It is the wiring.',
  },
  {
    kind: 'para',
    text: 'The club’s first answer was drafted in the founding season. And be fair to it: it is the answer most organisations reach for first. It is a **naming pattern** — a rule that asks the spelling of a name to carry the meaning of a fact. In five-year-old words: if the name starts with lead, the member can lead. Just the name. Nothing more. The old duty board was one catch-all class named DutyBoard. It recorded the season’s work as methods. The convention ruled like this: any method spelled lead-something records a lead duty. A lead duty is work that only a lead-capable member may take. Can you smell the danger already? The board carried three such spellings: leadKalsubai, leadRajgad and leadCleanup. The old roster tool scanned the names. It matched the convention. It printed its verdict: three lead duties on the season. The committee read the board. The committee believed it. Should they have?',
  },
  {
    kind: 'para',
    text: 'That belief was misplaced. The census says exactly how. Only two of the three spellings meant it. The method leadKalsubai truly leads the Kalsubai day trek. That is the trek whose 500-rupee seat walked the refund ladder of 5.1. The method leadRajgad truly leads the Rajgad fort trek. But the third one, leadCleanup, is the litter patrol. Honest work. Necessary work. Housekeeping — and nothing whatsoever to do with leading a trip. And here is the strange part. The old tool was not even naive. It used **reflection** — the facility by which a running program inspects its own loaded classes — to walk DutyBoard’s declared methods. It kept every name starting with lead. Three names in, three names out. The scan was perfectly faithful to its rule. The rule was perfectly blind to the truth. A spelling cannot carry meaning. It can only carry itself. So the convention had no way to know that one of its three hits was a lie.',
  },
  {
    kind: 'algorithm',
    title: 'The 2016 answer — the DutyBoard and the scan that trusted it',
    lines: [
      { code: 'public class DutyBoard {', note: 'the founding season’s catch-all — duties recorded as methods' },
      { code: '  public void leadKalsubai() { /* the Kalsubai day trek */ }', note: 'a true lead duty — spelled lead-something, and it means it' },
      { code: '  public void leadRajgad()   { /* the Rajgad fort trek */ }', note: 'a true lead duty — spelled lead-something, and it means it' },
      { code: '  public void leadCleanup() { /* the litter patrol */ }', note: 'the lie — housekeeping, spelled exactly like a lead duty' },
      { code: '}', note: 'three spellings — the census counts them all alike' },
      { code: '// the old tool — the scan that trusted the spelling', note: 'reflection, even then — the eye without a plate to read' },
      { code: 'for (Method m : DutyBoard.class.getDeclaredMethods())', note: 'every declared method, by reflection' },
      { code: '  if (m.getName().startsWith("lead"))', note: 'the naming pattern, in code' },
      { code: '    board.add(m.getName());', note: '3 hits — one of them a lie' },
    ],
    note: 'The scan is honest machinery pointed at a dishonest rule: reflection reports the names faithfully, and the names report nothing but themselves. The board prints three lead duties; the truth is two, and no tool could ever have found the difference.',
  },
  {
    kind: 'figure',
    caption: 'The naming-pattern lie. The old DutyBoard carries three methods spelled lead-something — two true lead duties, leadKalsubai and leadRajgad, and one housekeeping liar, leadCleanup, the litter patrol. The old tool keeps every name starting with lead and reports 3 lead duties where the honest census is 2; below, the re-spelled leadKalsubai, one s short, matches nothing at all, and the Kalsubai leader line vanishes from the board without a word.',
    svg: jav53LieSvg(),
  },
  {
    kind: 'para',
    text: 'The second defect is quieter than the first. The club paid for it one later season. A refactor re-spelled the Kalsubai line. It became leadKalsubai — one s short. And the board never showed that line again. Why did nobody catch it? The scan found nothing. The name simply was not the pattern. No error came. No warning came. No hint of any kind was produced anywhere. The Kalsubai leader line was missing from the board for a whole season. Then a trekker finally noticed the gap. This is the deepest danger of a naming pattern: it fails in silence — a **silent failure**, a failure that produces no error and no warning at all. A misspelled convention name does not break the program. It just quietly is not the convention. And the lie compounds. The board that over-counted the cleanup crew now under-counts the Kalsubai lead. Both mistakes stay invisible. Both stay uncounted, by anything. Nobody says a word — not even the computer.',
  },
  {
    kind: 'list',
    items: [
      'Typos fail silently — a misspelled name matches nothing. No error, no warning and no tool ever says a word.',
      'Nothing confines the pattern to the right places — paste the spelling onto a class name, a field, a parameter, anywhere. The convention cannot refuse any of them.',
      'The pattern carries no values — a spelling can mark that something is a lead duty. But it can never say that this leader’s ceiling is 24 seats. A convention marks; it never measures.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The naming pattern’s three ways to fail',
    text: 'Here are the three lies, side by side. The census lie: three methods matched the convention, but only two meant it — leadCleanup is housekeeping. So every board over-reported by exactly one. The typo lie: the re-spelled leadKalsubai matched nothing, and the board silently under-reported. The confinement lie: nothing stops the convention’s spelling from being pasted where it means nothing. A class named LeadCoordinator hopes its way into the scan. No tool refuses it. Under all three runs one law. It is this section’s verdict, and it is worth saying aloud: a promise enforced only by spelling is enforced by nobody.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Naming pattern',
        def: 'A rule that asks the spelling of a name to carry a fact about the program — any method spelled lead-something is a lead duty. It has no compiler behind it. So it can be misspelled silently, pasted anywhere — and it carries no values at all.',
      },
      {
        term: 'Silent failure',
        def: 'A failure that produces no error and no warning. The re-spelled leadKalsubai simply is not the pattern, so the scan quietly omits it. The most dangerous failures in software are the silent ones — and naming patterns invite them by design.',
      },
      {
        term: 'Lead duty',
        def: 'Work that only a lead-capable member may take — leading a trek. The old board recorded lead duties by spelling. The modern roster records lead capability as a plate on the Guide type itself.',
      },
      {
        term: 'Annotation',
        def: 'A metadata mark attached to a declaration — a class, a method, a field — written in the source and readable by tools. It changes no semantics — the marked code behaves exactly the same. It changes what the tools can know.',
      },
      {
        term: 'Metadata',
        def: 'Data about the code, not behaviour of the code — what a declaration is for, who may use it, what ceiling it carries. Annotations are metadata made machine-readable.',
      },
      {
        term: 'Wiring layer',
        def: 'The practice of attaching facts to declarations as annotations, and having tools read those facts — the compiler at compile time, reflection-driven tools at run time. This lesson’s title, and its subject.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the naming pattern against the annotation on the roster',
    steps: [
      'Take the old census exactly as the pins hold it. Three methods are spelled lead-something: leadKalsubai, leadRajgad, leadCleanup. Only two are true lead duties, because leadCleanup is the litter patrol. Now price the convention first. What does the old tool print?',
      'So, the convention’s answer is three. The scan counts spellings. And leadCleanup is spelled exactly like a lead duty while meaning housekeeping. So the board over-reports by $3 - 2 = 1$ lie. No tool can find it — because the lie lives in a meaning the spelling never carried.',
      'Now price the annotation. The plate @LedCapable(maxSeats = 24) is placed on class Guide, and on nothing else. Try a misspelled use — @LedCapalbe, say. It names no declared annotation type, so the class does not compile at all. The typo either compiles on the right class, or does not compile. There is no third outcome.',
      'Check the members walk. The modern tool asks each of the five roster members’ classes. Exactly the two tier-G members — Asha and Esha, the guides — answer true. That is the 2-of-5 census ch. 4 pinned, riding the wiring unchanged. The board carries two names. Both are true.',
      'Hence the pricing. The convention answers three duties, one of them a lie, and never notices its own typo. The annotation answers two members, both true, and refuses to compile on any typo. The honest wiring costs the same one line of use — and lies about nothing.',
    ],
    answer: 'The convention reports 3 lead duties with only 2 true intents and fails silently on its typo; the annotation marks class Guide alone, the board lists the 2 guides Asha and Esha of the 5-member roster, and a misspelled use does not compile at all.',
  },
  {
    kind: 'equation',
    latex: '3 - 2 = 1',
    note: 'The naming-pattern census, priced. Three spellings. Two true intents. Every board the old tool printed carried exactly one lie. No scan could ever have found it, because the lie lived in a meaning the spelling never carried.',
  },
  {
    kind: 'table',
    caption: 'The old roster’s naming-pattern census — three spellings, two true intents, one silent failure.',
    head: ['Method on the old DutyBoard', 'The scan (name starts with lead)', 'The honest verdict'],
    rows: [
      ['leadKalsubai', 'a hit — counted as a lead duty', 'true intent — leads the Kalsubai day trek, the 500-rupee seat of 5.1’s refund walk'],
      ['leadRajgad', 'a hit — counted as a lead duty', 'true intent — leads the Rajgad fort trek'],
      ['leadCleanup', 'a hit — counted as a lead duty', 'the lie — the litter patrol, housekeeping, not leading'],
      ['leadKalsubai — a later re-spelling, one s short', 'not a hit — the name simply is not the pattern', 'the silent failure — no error, no warning, the Kalsubai line vanishes from the board'],
    ],
  },
  {
    kind: 'heading',
    text: 'The standing census, cashed',
  },
  {
    kind: 'para',
    text: 'The club never needed this lesson to meet **annotations**. It has been using four of them since chapter 4. Now the standing census can be cashed in one place. First, @Override — met in ch. 4 as the typo-catcher. It sits on the Guide re-pricing of annualFee. That is where the guide discount was pinned. The annotation asks the compiler to verify that the signature genuinely overrides a supertype method. Picture the danger without it. A one-letter slip in the method name would quietly declare a brand-new, unrelated method. Nobody would know. With the annotation, the same slip is a compile error at the scene. The compiler — not a convention — keeps the promise.',
  },
  {
    kind: 'para',
    text: 'Second, @FunctionalInterface — met in 4.2 as the one-abstract-method verifier. It sits on the club’s Permitted contract. That contract’s single abstract promise is canLead(). Now try an edit that adds a second abstract method. The annotation turns that edit into a compile error the moment it is typed. Third, @SuppressWarnings — met in 4.3 as the raw-type silencer. The raw form of a shelf is the pre-generics spelling that compiles with an unchecked warning. That warning can be silenced in exactly one honest place: annotate the method that must keep the legacy door. And notice — the warning is not deleted. It is answered, in writing, by the programmer who accepted the risk.',
  },
  {
    kind: 'para',
    text: 'Fourth, @Deprecated — new to this lesson: the sunset marker. A member marked @Deprecated still compiles. It still runs. But the compiler warns at every use, everywhere, until the last caller is retired. The club could have used it to bury the naming convention itself. Mark the old convention-following method with @Deprecated, and every future caller is told, at every call, that the door is closing. Now notice what all four annotations have in common. It is the entire answer to the naming pattern. Each is a promise the compiler checks. No spelling discipline. No human vigilance. A machine-enforced fact about the code, checked at the very moment the code is written.',
  },
  {
    kind: 'algorithm',
    title: 'The standing census — four annotations already at work',
    lines: [
      { code: '@Override', note: 'the typo-catcher — a misspelled override is a compile error' },
      { code: 'public int annualFee() { /* the Guide re-pricing of ch. 4 */ }', note: 'a wrong signature is refused, not silently added' },
      { code: '@FunctionalInterface', note: 'the one-abstract-method verifier — 4.2' },
      { code: 'public interface Permitted { boolean canLead(); }', note: 'a second abstract promise fails the compile' },
      { code: '@SuppressWarnings("unchecked")', note: 'the raw-type silencer — 4.3' },
      { code: 'public void legacyWalk() { List raw = new ArrayList(); }', note: 'the known warning answered in one place' },
      { code: '@Deprecated', note: 'the sunset marker — the compiler warns at every use' },
      { code: 'public void leadByNamingConvention() { }', note: 'the 2016 answer, marked for retirement' },
    ],
    note: 'Four annotations, four different jobs — but one shared shape: each is checked. The override is verified, the functional census is verified, the warning is answered in writing, and the sunset is announced at every use. The naming pattern could deliver none of the four, and that gap is the lesson’s opening ledger.',
  },
  {
    kind: 'table',
    caption: 'The standing census cashed — four annotations the club has used since ch. 4, each doing work a naming pattern cannot.',
    head: ['Annotation', 'Met in', 'The work it does', 'The failure it prevents'],
    rows: [
      ['@Override', 'ch. 4', 'the typo-catcher — verifies the signature genuinely overrides a supertype method', 'a misspelled override becoming a silent new method'],
      ['@FunctionalInterface', '4.2', 'the one-abstract-method verifier — a second abstract promise fails the compile', 'a contract silently drifting out of lambda shape'],
      ['@SuppressWarnings', '4.3', 'the raw-type silencer — the known warning answered in one place', 'a warning nagging forever, or ignored forever'],
      ['@Deprecated', 'this lesson', 'the sunset marker — the compiler warns at every use of the marked member', 'callers of a retiring door never learning it is closing'],
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What an annotation is',
    text: 'An annotation is metadata: data about the code, attached to a declaration, written in the code itself. In five-year-old words: an annotation is a sticky note stuck on a box. The note does not change what is inside the box. It tells you something about the box. An annotation changes no semantics — the marked member compiles and runs exactly as it would unmarked, a fact this lesson will keep pricing. What it changes is what tools can know. The compiler is merely the first and most familiar tool. The probes of the coming sections extend the same idea to tools that run after the compile. A naming pattern, by contrast, is metadata only in the eye of a reader who happens to know the convention. Which is to say: in nobody’s eye, reliably.',
  },
  {
    kind: 'para',
    text: 'The standing four are gifts of the standard library. They are read-only. Their meanings are fixed by the language itself. But the club’s own fact is not one the library could ever anticipate. Which members may lead? And with what seat ceiling? The 2016 answer to that question was a spelling. The club needs a plate of its own. The plate must be a type-level mark that carries a value. It must land where it is told to land. And the roster tool must be able to read it at run time. Declaring that plate is the next section’s single move. It takes one line more than the convention ever did — the @ before the interface.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-jav53-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WIRING READ: the roster tool's two probes on    */
/* the Class objects — Guide's plate answering true and reading 24,   */
/* the ordinary Trekker's bare type answering false.                    */
/* ------------------------------------------------------------------ */

function jav53WiringSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 484" role="img" aria-label="The wiring read. The roster tool, the reflection eye, runs two probes on Class objects. Probe one, is the plate present: Guide.class.isAnnotationPresent of LedCapable.class answers true, because the Guide type carries the plate @LedCapable(maxSeats = 24); the ordinary Trekker type carries no plate and answers false. Probe two, read the plate: LedCapable led equals Guide.class.getAnnotation of LedCapable.class, and led.maxSeats() answers 24 — the wiring layer in one line. On Trekker the read would hand back null — a reference to nothing, never an exception. The law strip: the plate rides on the type — Guide answers true, the ordinary Trekker false, and the value reads in one line.">`)
  parts.push(`<defs><marker id="jav53bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the wiring read — the tool asks the class, and the plate answers</text>`)
  // the tool plate
  parts.push(`<rect x="24" y="48" width="330" height="330" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="189" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the roster tool — the reflection eye</text>`)
  parts.push(`<text x="40" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">two probes, on the Class object:</text>`)
  parts.push(`<text x="40" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">probe 1 — present?</text>`)
  parts.push(`<text x="40" y="148" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide.class.isAnnotationPresent(</text>`)
  parts.push(`<text x="52" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class)</text>`)
  parts.push(`<text x="40" y="190" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Guide → true · Trekker → false</text>`)
  parts.push(`<text x="40" y="214" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">probe 2 — read:</text>`)
  parts.push(`<text x="40" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable led =</text>`)
  parts.push(`<text x="40" y="254" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide.class.getAnnotation(</text>`)
  parts.push(`<text x="52" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class);</text>`)
  parts.push(`<text x="40" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">led.maxSeats() → 24</text>`)
  parts.push(`<text x="40" y="322" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">on Trekker the read hands back null —</text>`)
  parts.push(`<text x="40" y="340" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a reference to nothing, never an exception</text>`)
  parts.push(`<text x="40" y="364" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ask first, read second</text>`)
  // the Guide plate
  parts.push(`<rect x="420" y="48" width="396" height="150" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class Guide</text>`)
  parts.push(`<rect x="448" y="88" width="250" height="58" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="573" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">@LedCapable(maxSeats = 24)</text>`)
  parts.push(`<text x="573" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the plate the class carries</text>`)
  parts.push(`<text x="618" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends Member · the tier-G members: Asha, Esha</text>`)
  // the Trekker plate
  parts.push(`<rect x="420" y="222" width="396" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">class Trekker — the ordinary trekker</text>`)
  parts.push(`<text x="618" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no plate — nothing for the eye to read</text>`)
  parts.push(`<text x="618" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">implements Refundable only — the 4.2 census</text>`)
  parts.push(`<text x="618" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">isAnnotationPresent → false</text>`)
  // the probe arrows and verdicts
  parts.push(`<line x1="358" y1="117" x2="444" y2="117" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53bArrow)"/>`)
  parts.push(`<text x="401" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">true</text>`)
  parts.push(`<line x1="358" y1="280" x2="416" y2="280" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav53bArrow)"/>`)
  parts.push(`<text x="387" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">false</text>`)
  // the law strip
  parts.push(`<rect x="24" y="404" width="792" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="426" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the plate rides on the type — Guide answers true, the ordinary Trekker false</text>`)
  parts.push(`<text x="420" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and the value reads in one line — led.maxSeats() is 24</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53b: Block[] = [
  {
    kind: 'heading',
    text: 'The declaration: an interface with an @',
  },
  {
    kind: 'para',
    text: 'The club’s own plate is declared in one short file. Every token of the declaration is load-bearing. The form is @interface — the familiar interface keyword with an @ in front. It declares an **annotation type** — a new kind of type. Its business is to be applied to other declarations, never implemented by classes. Here is the whole of it, the pinned form: @interface LedCapable { int maxSeats() default 24; }. That is the annotation type LedCapable, carrying one element. No body. No constructors. No state. A shape for a fact, waiting to be read.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration — the bare pinned form',
    lines: [
      { code: 'public @interface LedCapable {', note: 'the @ on interface — an annotation type, not a contract' },
      { code: '  int maxSeats() default 24;', note: 'the element — method-like; the default is the standing seat ceiling' },
      { code: '}', note: 'declared once, in LedCapable.java — used many times' },
    ],
    note: 'The ch. 1 file census rides the new declaration kind unchanged: the public type lives in LedCapable.java and compiles to LedCapable.class, one type per file, exactly as Member did in ch. 3. The @ does not change the filing; it changes the business — this type will be applied to Guide, never implemented by it.',
  },
  {
    kind: 'para',
    text: 'Read the body the way the compiler reads it. int maxSeats() is an **element** — a declaration that looks exactly like a method with no parameters and no body. It names a value slot that a use may fill. default 24 is the element’s **default value** — the value that answers when a use omits it. And the club’s 24 is no accident. It is the standing seat ceiling MAX_SEATS 24, pinned by the 4.2 contract census, riding again as the plate’s fallback. In five-year-old words: maxSeats() is a little question the plate can always be asked. If nobody writes an answer on the plate, the plate still knows what to say. It says 24. An annotation type with no elements at all is a **marker annotation** — a pure mark, like @Override. LedCapable is a valued one. Its value is the ceiling.',
  },
  {
    kind: 'para',
    text: 'The use is a different register from the declaration. Keeping the two apart is half the craft. A declaration is written once. A use is written wherever a declaration is to be marked. It looks like this: @LedCapable(maxSeats = 24) on class Guide. The type name comes with its @. The element is filled as a name = value pair. The whole plate sits just above the declaration it marks. Now try leaving the value out. When every element has a default, the use may go bare — @LedCapable alone on a class. And maxSeats() still answers 24. The default fills the omission. One element name is special. An element named value may be written without its name at the use. That is why single-valued annotations read so clean in the wider world.',
  },
  {
    kind: 'algorithm',
    title: 'The use — the plate on the Guide type',
    lines: [
      { code: '// the full use — the element spelled out', note: '' },
      { code: '@LedCapable(maxSeats = 24)', note: 'the plate on the Guide type, the lead-capable subtype of ch. 4' },
      { code: 'public class Guide extends Member implements Permitted { /* body */ }', note: 'one bloodline, the lead permit — the ch. 4 census, unchanged' },
      { code: '// the bare use — the default fills the omission', note: '' },
      { code: '@LedCapable', note: 'legal: maxSeats() still answers 24 — the standing seat ceiling' },
    ],
    note: 'The plate changes none of the Guide body — no semantics move, nothing re-prices, canLead answers as it answered in ch. 4. What changes is what tools can know about the type; the roster tool of the next section is the plate’s first customer.',
  },
  {
    kind: 'para',
    text: 'The element itself has a census. It is short. An element may be a primitive, a String, a Class, an enum type, an annotation, or an array of any of those. Nothing else. No Member. No Trail. No live roster object. The values must be spelled in the source, at the use, readable without running a single constructor. That is why an element can carry a seat ceiling or a Class literal — but never a constructed object. Is the constraint pedantry? No. A plate is read by tools that never run the club’s code. So every value on it must survive being read cold.',
  },
  {
    kind: 'list',
    items: [
      'A primitive — int maxSeats(), the club’s seat ceiling.',
      'A String — a name, a code, a label.',
      'A Class literal — a type named, never constructed.',
      'An enum constant — one of a closed census.',
      'An annotation — a plate riding a plate.',
      'An array of any of these — several values, one element.',
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Annotation type',
        def: 'The declaration @interface LedCapable { … } — a type declared like an interface with an @ in front. Its business is to be applied to other declarations, never implemented by classes. It lives in its own file and compiles to its own class file, like every type.',
      },
      {
        term: 'Element',
        def: 'A value slot declared inside an annotation type, shaped exactly like a method with no parameters and no body — int maxSeats(). A use fills it as a name = value pair. Nothing else on the plate carries data.',
      },
      {
        term: 'Default value',
        def: 'The value an element answers when the use omits it — default 24 for maxSeats. A plate whose every element has a default may be used bare, @LedCapable alone.',
      },
      {
        term: 'Marker annotation',
        def: 'An annotation type with no elements at all — a pure mark, like @Override. The wiring works the same; there is simply nothing to read but presence.',
      },
      {
        term: 'Reflection',
        def: 'The facility by which a running program inspects its own loaded classes — the eye this lesson wires. The annotation probes isAnnotationPresent and getAnnotation are reflection calls on the Class object.',
      },
      {
        term: 'Class object and class literal',
        def: 'Every loaded type has one Class object — the type’s mirror in the running program. The class literal Guide.class names that mirror in code; the probes live on it.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Declaration once, use everywhere',
    text: 'The declaration @interface LedCapable { int maxSeats() default 24; } is written once and lives in its own file; the uses @LedCapable(maxSeats = 24) are written at every declaration the fact belongs to. In five-year-old words: the declaration is the cookie cutter. You make it once. The uses are the cookies. You stamp one out at every declaration the fact belongs to. Confusing the two registers is the beginner’s standing slip. Filling the element inside the declaration, as if the declaration were a use. Or annotating a use, as if it declared the type. The declaration owns the shape — which elements exist, and what each defaults to. The use owns the values — what this particular marked declaration says.',
  },
  {
    kind: 'para',
    text: 'Before the wiring, one honest paragraph about what the plate does. Ready? Nothing. An annotation changes no semantics. The marked class compiles and runs exactly as it would unmarked. It dispatches the same. It prices the same. It refunds the same. This is not a weakness. It is the design. The plate is a fact held still, for tools to read. The compiler is one such tool. The roster tool is another. Neither needs the fact to change behaviour to make it valuable. Imagine metadata that changed behaviour on the sly. That would be a hidden method call. The plate is not that. The plate is a label — and labels are read, never executed.',
  },
  {
    kind: 'heading',
    text: 'The wiring: reflection reads the plates',
  },
  {
    kind: 'para',
    text: 'Who reads the plate? **Reflection** — the same facility the old tool used for its name scan. But now it is pointed at plates, not spellings. Every loaded type has one **Class object**. Think of it as the type’s mirror in the running program. The **class literal** — Guide.class, Trekker.class, LedCapable.class — names that mirror in code. On that mirror live the two probes this section needs. The first is isAnnotationPresent. It asks: is a plate of a given annotation type present? The second is getAnnotation. It reads the plate itself. In five-year-old words: every class carries a mirror. You can ask the mirror a yes-or-no question — is this note on you? And you can ask it to hand you the note. Reflection is the eye. The plates are what it sees. And unlike the old scan, the eye is reading facts the compiler has already checked.',
  },
  {
    kind: 'para',
    text: 'Walk the wiring on the two classes the census cares about. The Guide type carries the plate. So the presence read on the Guide type — the isAnnotationPresent probe, with the LedCapable plate as its argument — answers true. The ordinary Trekker type carries no plate. Its contracts, by the 4.2 census, are Refundable only. So the same probe answers false on the Trekker type. And the reading probe behaves differently on each. On Guide it returns the plate instance. On Trekker it returns null — a reference to nothing, not an exception. Careful now. The footgun is standard issue. Dereference before checking presence, and the tool crashes on the Trekker line. Ask first, read second — and the walk never stumbles.',
  },
  {
    kind: 'figure',
    caption: 'The wiring read. The roster tool — the reflection eye — runs its two probes on the Class objects: the presence probe answers true on Guide, whose type carries the plate @LedCapable(maxSeats = 24), and false on the ordinary Trekker, whose type carries no plate; the reading probe returns the plate instance on Guide and would return null on Trekker. The value reads in one line — led.maxSeats() is 24.',
    svg: jav53WiringSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The roster tool — the wiring, end to end',
    lines: [
      { code: 'if (Guide.class.isAnnotationPresent(LedCapable.class)) {', note: 'the probe — true on the Guide type' },
      { code: '  LedCapable led = Guide.class.getAnnotation(LedCapable.class);', note: 'the read — the plate instance' },
      { code: '  System.out.println("Guide — lead-capable, max seats " + led.maxSeats());', note: 'the value — 24, the standing ceiling' },
      { code: '}', note: 'the presence asked first, the value read second' },
      { code: '// on the ordinary Trekker: the probe answers false,', note: 'the plate rides the type, and the Trekker type has none' },
      { code: '// and getAnnotation would hand back null — never an exception', note: 'ask first, read second — the walk never stumbles' },
    ],
    note: 'Two probes, one guard, one read: the whole tool. The output line prints Guide — lead-capable, max seats 24, and the Trekker line prints nothing at all, because the tool never reads what the presence probe has refused.',
  },
  {
    kind: 'table',
    caption: 'The wiring walk’s verdicts, probe by probe — the Guide type carries the plate; the ordinary Trekker does not.',
    head: ['The probe, on the Class object', 'Guide', 'The ordinary Trekker'],
    rows: [
      ['isAnnotationPresent(LedCapable.class)', 'true — the plate is present on the type', 'false — no plate to find'],
      ['getAnnotation(LedCapable.class)', 'the LedCapable plate instance', 'null — a reference to nothing, not an exception'],
      ['the read, led.maxSeats()', '24 — the value the use spelled', 'no read — the probe answered false first'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the one line that matters. The pins call it the wiring layer in one line. The getAnnotation read on the Guide type hands back the plate. Ask it maxSeats(). It answers 24. That is the whole wiring. Now look at who wrote what. The declaring programmer wrote the plate onto the type. The tool-writing programmer wrote the probe against it. The two never met. The annotation is the hand-off. Reflection is the courier. The board then walks the roster exactly as the club’s loops always have. For each of the five members, ask the object’s class. Print the members whose class answers true. Two names survive — Asha and Esha, the tier-G guides. The leader board is wired, not hand-listed.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Wire the leader board by reflection on both classes',
    steps: [
      'Take the two classes exactly as marked. Guide carries @LedCapable(maxSeats = 24) on its type declaration. The ordinary Trekker carries no plate — its contracts, by the 4.2 census, are Refundable only. And note what the tool asks. It asks each Class object. It never asks each object’s fields.',
      'So, probe Guide. The isAnnotationPresent read answers true — the plate is present on the type. And every Guide object, Asha’s and Esha’s among them, answers for it through the shared mirror.',
      'Now, probe Trekker. The same question answers false. The reading probe getAnnotation would hand back null on this class — a reference to nothing, never an exception. So the tool asks first and reads second. The Trekker line never crashes the board.',
      'Check the read on Guide. The getAnnotation probe hands back the plate. Ask it maxSeats(). It answers 24 — the value the use spelled. And it is the same 24 that would answer had the use gone bare, the default filling the omission. The wiring layer in one line.',
      'Hence the printed board. Five members walked. Two names survive: Asha — lead-capable, max seats 24; Esha — lead-capable, max seats 24. The footer carries the 5.1 ratings census unchanged — five guide ratings {4, 5, 4, 5, 3}, sum 21, honest mean 4.2. Why unchanged? Because the wiring carries facts about types, and the arithmetic of the facts stays exactly where ch. 2 and 5.1 left it.',
    ],
    answer: 'Guide answers true and reads 24; the ordinary Trekker answers false and would read null; the board prints the two guides Asha and Esha, both at max seats 24, with the ratings census mean 4.2 riding along unchanged.',
  },
  {
    kind: 'equation',
    latex: '(4 + 5 + 4 + 5 + 3) \\div 5 = 4.2',
    note: 'The board’s footer rides the 5.1 ratings census through the wiring unchanged. Five guide ratings. Sum 21. Honest mean 4.2. Annotations carry facts about declarations. The arithmetic of the facts is not theirs to touch.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The wiring layer in one line',
    text: 'A naming pattern asked every future reader to know a convention. A plate asks only the tool. Feel the difference. The declaration once. The use at every marked declaration. The probe at run time. Three moves — possibly three different programmers — and one fact carried without a meeting. That is the wiring layer. The annotation is the contract between the declarer and the tool. Reflection is the courier who never reads what he carries.',
  },
  {
    kind: 'para',
    text: 'The walk, though, quietly depended on a question neither section asked. Where does the plate live? If the compiler discards it after checking, the eye at run time sees nothing. If it rides into the class file but reflection cannot find it, the eye sees nothing all the same. Both failures are silent — in exactly the 2016 way. The answer is a census of three levels, called **retention** — where the plate lives, and for how long. And a census of landing places, called **targets** — where the plate may sit. Together they close the wiring layer’s last door.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-jav53-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE RETENTION LADDER: three shelves — SOURCE        */
/* (discarded after the compile, @Override), CLASS (in the class file  */
/* but invisible to reflection, the rare default) and RUNTIME         */
/* (@LedCapable, readable by the tools) — with the reflection eye     */
/* reading only the RUNTIME shelf.                                     */
/* ------------------------------------------------------------------ */

function jav53RetentionSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 544" role="img" aria-label="The retention ladder. Three shelves. Shelf SOURCE — discarded after the compile: @Override sits here; the compiler checks the override, then throws the plate away — nothing of it rides into the class file; nothing left for any eye to read. Shelf CLASS — the rare default: the plate is in the class file but invisible to reflection; a declaration with no @Retention lands here by default; the eye can look, and still see nothing. Shelf RUNTIME — readable by the tools: @LedCapable(maxSeats = 24) sits here; the plate stays live in the running program; the reflection eye reads this shelf only. The eye — the roster tool, reflection — sees the RUNTIME shelf, is blocked from the CLASS shelf, and finds nothing on the SOURCE shelf. The law strip: three levels — SOURCE discarded after the compile, CLASS the unseen default, RUNTIME tool-readable.">`)
  parts.push(`<defs><marker id="jav53cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the retention ladder — three shelves, one eye</text>`)
  // shelf SOURCE
  parts.push(`<rect x="40" y="56" width="500" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">SOURCE — discarded after the compile</text>`)
  parts.push(`<text x="70" y="106" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@Override sits here — the compiler checks the override,</text>`)
  parts.push(`<text x="70" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">then throws the plate away: nothing rides into the .class file</text>`)
  parts.push(`<text x="70" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">nothing left for any eye to read</text>`)
  // shelf CLASS
  parts.push(`<rect x="40" y="194" width="500" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">CLASS — the rare default</text>`)
  parts.push(`<text x="70" y="244" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">in the .class file, but invisible to reflection —</text>`)
  parts.push(`<text x="70" y="264" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a declaration with no @Retention lands here by default</text>`)
  parts.push(`<text x="70" y="288" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the eye can look, and still see nothing</text>`)
  // shelf RUNTIME
  parts.push(`<rect x="40" y="332" width="500" height="118" rx="10" fill="none" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="358" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">RUNTIME — readable by the tools</text>`)
  parts.push(`<text x="70" y="382" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@LedCapable(maxSeats = 24) sits here —</text>`)
  parts.push(`<text x="70" y="402" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the plate stays live in the running program</text>`)
  parts.push(`<text x="70" y="426" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the reflection eye reads this shelf only</text>`)
  // the eye
  parts.push(`<circle cx="680" cy="230" r="46" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<circle cx="680" cy="230" r="16" fill="#2563eb"/>`)
  parts.push(`<text x="680" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the roster tool</text>`)
  parts.push(`<text x="680" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reflection — the eye</text>`)
  parts.push(`<text x="680" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reads RUNTIME only</text>`)
  // sight lines
  parts.push(`<line x1="634" y1="258" x2="546" y2="390" stroke="#059669" stroke-width="1.5" marker-end="url(#jav53cArrow)"/>`)
  parts.push(`<line x1="634" y1="246" x2="546" y2="253" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<line x1="584" y1="244" x2="596" y2="256" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<line x1="584" y1="256" x2="596" y2="244" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">unseen</text>`)
  parts.push(`<text x="560" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">discarded — nothing to read</text>`)
  // the law strip
  parts.push(`<rect x="24" y="470" width="772" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="492" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">three levels — SOURCE discarded after the compile · CLASS the unseen default · RUNTIME tool-readable</text>`)
  parts.push(`<text x="410" y="512" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">@Override on the first · @LedCapable on the third — and the eye reads only the third</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DECLARATION PLATE: the @interface form with    */
/* its method-like element, the default 24, and the two use registers. */
/* ------------------------------------------------------------------ */

function jav53DeclSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 330" role="img" aria-label="The declaration plate. Left, the meta-annotated declaration: @Retention(RetentionPolicy.RUNTIME) — the plate stays readable at run time; @Target(ElementType.TYPE) — it may land on types only; public @interface LedCapable — the @ on interface declares an annotation type; int maxSeats() default 24 — the element, method-like with no body, and the default 24 that answers when a use omits it. Below, the two use registers: the full use @LedCapable(maxSeats = 24) on class Guide, and the bare use @LedCapable, where maxSeats still answers 24 — the default fills every omission. The law strip: an interface with an @, elements like methods, defaults fill the omissions.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the declaration plate — an interface with an @, an element with a default</text>`)
  parts.push(`<text x="40" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">@Retention(RetentionPolicy.RUNTIME)</text>`)
  parts.push(`<text x="40" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">@Target(ElementType.TYPE)</text>`)
  parts.push(`<text x="40" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">public @interface LedCapable {</text>`)
  parts.push(`<text x="40" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">  int maxSeats() default 24;</text>`)
  parts.push(`<text x="40" y="140" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">}</text>`)
  parts.push(`<line x1="290" y1="56" x2="382" y2="56" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the plate stays readable at run time</text>`)
  parts.push(`<line x1="300" y1="96" x2="382" y2="96" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the @ on interface — an annotation TYPE</text>`)
  parts.push(`<line x1="300" y1="116" x2="382" y2="116" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the element — method-like, no body; default 24</text>`)
  parts.push(`<rect x="40" y="160" width="680" height="90" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="60" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the use on Guide:  @LedCapable(maxSeats = 24)</text>`)
  parts.push(`<text x="60" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the bare use:      @LedCapable — maxSeats() still answers 24</text>`)
  parts.push(`<text x="60" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the default fills every omission — 24, the standing seat ceiling</text>`)
  parts.push(`<rect x="24" y="270" width="712" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">an interface with an @ · elements like methods · defaults fill the omissions</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE MARKER COMPARISON: Serializable's compile-    */
/* time type check beside the plate's run-time metadata read.          */
/* ------------------------------------------------------------------ */

function jav53MarkerSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 344" role="img" aria-label="The marker interface versus the marker annotation. Left, the marker interface: interface Serializable — a method that demands the type, void archive of a Serializable sheet; an unmarked argument such as archive of a new TrailMap is refused at compile time; the compiler checks the type — no tool needed. Right, the marker annotation: @interface LedCapable — a tool that reads the plate, Guide.class.isAnnotationPresent of LedCapable.class, answered at run time — true on Guide; the tool reads the metadata — no type involved. The law strip: the interface defines a type the compiler checks, the annotation marks metadata the tools read — both keep their jobs.">`)
  parts.push(`<text x="390" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the marker interface vs the marker annotation — a type vs metadata</text>`)
  parts.push(`<rect x="30" y="48" width="350" height="210" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="205" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">marker interface — Serializable</text>`)
  parts.push(`<text x="50" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">interface Serializable { }</text>`)
  parts.push(`<text x="50" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a method that demands the type:</text>`)
  parts.push(`<text x="50" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">void archive(Serializable sheet)</text>`)
  parts.push(`<text x="50" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">archive(new TrailMap()) — an unmarked argument</text>`)
  parts.push(`<text x="50" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">is refused AT COMPILE TIME</text>`)
  parts.push(`<text x="50" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the compiler checks the type — no tool needed</text>`)
  parts.push(`<rect x="400" y="48" width="350" height="210" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="575" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">marker annotation — @LedCapable</text>`)
  parts.push(`<text x="420" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@interface LedCapable { }</text>`)
  parts.push(`<text x="420" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a tool that reads the plate:</text>`)
  parts.push(`<text x="420" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Guide.class.isAnnotationPresent(</text>`)
  parts.push(`<text x="440" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class)</text>`)
  parts.push(`<text x="420" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">is answered AT RUN TIME — true on Guide</text>`)
  parts.push(`<text x="420" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the tool reads the metadata — no type involved</text>`)
  parts.push(`<rect x="24" y="270" width="732" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="390" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the interface defines a TYPE the compiler checks · the annotation marks METADATA the tools read</text>`)
  parts.push(`<text x="390" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both keep their jobs — each where its check happens</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53c: Block[] = [
  {
    kind: 'heading',
    text: 'Retention, targets and the craft close',
  },
  {
    kind: 'para',
    text: 'The first closing question is survival. Where does the plate live, and for how long? The compiler is the plate’s first reader. But it need not be the last. And the language lets the declaration choose. There are exactly three levels — the retention census. **SOURCE**: the plate is discarded after the compile. The compiler checks it, then throws it away. Nothing of it rides into the class file. **CLASS**: the plate is written into the class file but is invisible to reflection. And this — surprisingly — is the default that applies when the declaration says nothing. **RUNTIME**: the plate stays readable in the running program. That is the only shelf the reflection eye can read. In five-year-old words: three shelves. A note thrown away after checking (SOURCE). A note locked in a box the eye cannot open (CLASS). A note left out on the table (RUNTIME). Three shelves. One eye. And the eye reads the third shelf only.',
  },
  {
    kind: 'figure',
    caption: 'The retention ladder. Three shelves — SOURCE, where @Override lives, discarded once the compiler has checked it; CLASS, the rare default, in the class file but invisible to reflection; and RUNTIME, where @LedCapable(maxSeats = 24) lives, readable by the tools. The reflection eye reads only the RUNTIME shelf: the CLASS shelf is blocked to it, and the SOURCE shelf is empty by the time any tool runs.',
    svg: jav53RetentionSvg(),
  },
  {
    kind: 'para',
    text: 'Place the witnesses. @Override is SOURCE retention. Exactly right — because only the compiler ever needs it. The check happens. The plate is discarded. The class file carries no trace of it. The club’s LedCapable must be RUNTIME retention. The roster tool reads it at run time, by reflection, while the board is being built. Now the CLASS shelf — the default — is the trap. It sounds like it ought to work. The plate is in the class file, after all. And still the eye reads nothing from it. A plate nobody can read is a spell with the meaning left out. That is why the meta-annotation is not optional decoration for any tool-read annotation.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration, meta-annotated — the tool-readable form',
    lines: [
      { code: '@Retention(RetentionPolicy.RUNTIME)', note: 'the plate survives into the running program — the eye can read it' },
      { code: '@Target(ElementType.TYPE)', note: 'the plate may land on type declarations only' },
      { code: 'public @interface LedCapable {', note: 'the same pinned declaration' },
      { code: '  int maxSeats() default 24;', note: 'the element — default 24, the standing seat ceiling' },
      { code: '}', note: 'the full form a tool-readable plate needs' },
    ],
    note: 'The two annotations on the annotation are meta-annotations — annotations on an annotation type declaration, read by the compiler itself as it checks the declaration and every future use. They are the declaration’s own wiring: retention says where the plate lives, target says where it may land.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Meta-annotation',
        def: 'An annotation on an annotation type declaration — @Retention and @Target are the two this lesson uses. Read by the compiler as it checks the declaration and every future use of the plate.',
      },
      {
        term: 'Retention policy',
        def: 'The survival level of a plate: SOURCE (discarded after the compile — @Override), CLASS (in the class file, invisible to reflection — the rare default) or RUNTIME (readable by the tools — @LedCapable). Chosen with the @Retention meta-annotation.',
      },
      {
        term: 'ElementType',
        def: 'The enumeration of landing places an annotation may mark — METHOD, TYPE, FIELD and PARAMETER among them. Named in the @Target meta-annotation; a use outside the named places is a compile error.',
      },
      {
        term: 'Marker interface',
        def: 'An interface with no methods that marks implementors as having a property — Serializable is the standing example. It defines a type, so the compiler checks it; a marker annotation defines metadata, so the tools read it.',
      },
      {
        term: 'Serializable',
        def: 'The standard library’s standing marker interface: no methods, a pure mark, declaring that instances may be written to an object stream. Because it is a type, the compiler can check it wherever a parameter demands it.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The retention census — three levels, one eye: reflection reads RUNTIME plates only.',
    head: ['Level', 'Where the plate lives', 'Who can read it', 'The pinned witness'],
    rows: [
      ['SOURCE', 'nowhere, after the compile — discarded once checked', 'the compiler, and nobody after it', '@Override — nothing of it rides into the class file'],
      ['CLASS', 'inside the class file', 'nobody by reflection — invisible to the eye', 'the rare default, when the declaration says nothing'],
      ['RUNTIME', 'the class file, live in the running program', 'the tools, by reflection', '@LedCapable — the roster tool’s shelf'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The forgotten @Retention — the annotation era’s own silent failure',
    text: 'Declare LedCapable without @Retention(RetentionPolicy.RUNTIME), and it lands on the CLASS shelf — the default. Watch the sad little story unfold. The source plainly carries the plate. The class file quietly contains it. And the roster tool’s isAnnotationPresent answers false anyway — because the eye reads only RUNTIME plates. The board prints nothing. No error is raised. The season’s leader list is silently empty. It is the re-spelled leadKalsubai, reborn in the annotation era, with the same silence and the same missing line. So here is the standing rule: every tool-read plate carries @Retention(RetentionPolicy.RUNTIME). Make it a reflex. Write it before the element is.',
  },
  {
    kind: 'para',
    text: 'The second census is about landing places. @Target({ElementType.METHOD, ElementType.TYPE}) — braces and all, a set of values from the ElementType enumeration — names the declarations a given annotation may mark. In this form: methods and types. Fields and parameters are among the other values. Now the important part. The misplaced use is a compile error, not a warning. An annotation whose target says types, used on a field, does not compile at all. And @Override, whose target is methods alone, does not compile on a class. This is the guard the naming convention never had. The old lead- spelling could be pasted onto any name anywhere — a class, a field, a parameter. The convention could refuse none of it. The plate is confined to its named places. And the compiler polices the border.',
  },
  {
    kind: 'list',
    items: [
      'ElementType.METHOD — the annotation may mark method declarations.',
      'ElementType.TYPE — classes and interfaces.',
      'ElementType.FIELD — the fields.',
      'ElementType.PARAMETER — the method parameters.',
      'The misplaced use is a compile error — @Override on a class does not compile.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP lens on the wiring layer',
    text: 'Three registers drill this lesson. The retention census: which level is the default (CLASS)? Which do the reflection tools read (RUNTIME)? Where does @Override sit (SOURCE — discarded after the compile)? The @Override recognition: which annotations are standard, what each verifies, and the equals-typo trap item 40 prices. The targets trivia: the ElementType values, the braces form @Target({ElementType.METHOD, ElementType.TYPE}), and the misplaced use as a compile error rather than a warning. The exam phrasings rotate every season. Those verdicts do not.',
  },
  {
    kind: 'para',
    text: 'The craft closes with three verdicts. All three come from Effective Java’s chapter on enums and annotations. Item 39: prefer annotations to naming patterns. That is the verdict this whole lesson priced. Recall the convention’s three failures: the silent typo, the unconfined placement, the valueless mark. Each one is answered by the plate. A misspelled use does not compile. A misplaced use does not compile. And the element carries the value the spelling never could. The typo either compiles on the right class, or does not. There is no third outcome. And that absence of a third outcome is the entire item.',
  },
  {
    kind: 'para',
    text: 'Item 40: consistently use @Override. The ch. 4 lesson cashed this into law. Price it at the check-in desk. Divya is wiring the roster’s equality. She writes public boolean equals(Member other), and believes she has overridden equals. Can you spot the slip? She has overloaded it — the parameter type differs. So the inherited equals, which compares references, is what the set actually calls. Now drop the five roster objects plus one duplicate Divya record into a set of Member. It counts 6, not 5. Write @Override above her signature, and the compiler refuses it on the spot: the method does not override or implement a supertype method. The annotation costs one line. It catches the bug at the desk, before the season. That is the ch. 4 law, now with its verdict number on it.',
  },
  {
    kind: 'para',
    text: 'Item 41: use marker interfaces to define types. This is the verdict that keeps two tools in their jobs. A **marker interface** is an interface with no methods. It marks a class as having a property. The standard library’s Serializable is the standing example. Because it is a type, the compiler can check it. A method whose parameter is Serializable refuses an unmarked argument at compile time. In five-year-old words: a marker interface is a badge the teacher can check at the door. A marker annotation is a note inside your bag that only a special reader can find. A marker annotation is metadata, not a type. No compile-time check. But it is readable at run time by the tools. And it can land on methods, fields and parameters — places where no interface could ever go. The rule of thumb is one question. Will you write methods that accept only the marked objects? Then choose the marker interface — the type is the check. Must the mark land where no interface can, or ride an annotation-driven framework? Then choose the annotation. Both keep their jobs. Neither retired the other. And the verdict exists precisely to refuse the claim that one did.',
  },
  {
    kind: 'algorithm',
    title: 'The item 40 law at the check-in desk — the slip refused',
    lines: [
      { code: '// the slip: an overload, not an override — and @Override refuses it', note: 'item 40, priced at the desk' },
      { code: '@Override public boolean equals(Member other) { /* … */ }', note: 'compile error — does not override or implement a supertype method' },
      { code: '// the craft: the true override', note: '' },
      { code: '@Override public boolean equals(Object o) { /* super.equals first, then the fields */ }', note: 'compiles — the set then counts 5, refusing the duplicate' },
    ],
    note: 'The desk’s arithmetic prices the slip: with the overload, the set calls the inherited reference-equality and counts 6 — the five members plus the duplicate record; with the true override, the duplicate is recognised and refused, and the count is 5. One annotation line stands between the two counts.',
  },
  {
    kind: 'table',
    caption: 'The craft close — Effective Java’s three verdicts on the wiring layer, priced on the club’s own witnesses.',
    head: ['Verdict', 'The rule', 'The club’s witness'],
    rows: [
      ['Item 39 — prefer annotations to naming patterns', 'the typo either compiles on the right class or does not; the mark is confined and carries values', 'the re-spelled line failed silently; a misspelled @LedCapalbe does not compile at all'],
      ['Item 40 — consistently use @Override', 'every override carries the annotation; the typo becomes a compile error', 'the equals(Member) overload refused at the desk — the set counts 5, not 6'],
      ['Item 41 — marker interfaces define types', 'the interface is a compiler-checked type; the annotation is tool-read metadata', 'Serializable refuses the unmarked argument at compile time; the plate is read at run time'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Before the plates',
    text: 'The naming pattern is not a straw man. It was the industry’s working default for years. The early JUnit asked its users to spell test methods test-something. And a typo there meant a test that silently never ran — with a false sense of security to follow. Then annotations arrived. The testing world adopted them, and the test mark became a plate that a runner reads. That is the exact shape of this lesson’s leader-board tool, at industrial width. The wider world paid the same tuition the club paid on its own board. The plates are the refund.',
  },
  {
    kind: 'para',
    text: 'Where does this layer go next? We name them as doorsteps only — the wiring this lesson teaches, at industrial width. The test framework JUnit marks test methods with @Test. Its runner reads the plates and invokes the marked methods. That is the leader-board tool’s exact shape. The persistence world marks classes @Entity and @Table. Its tools map the marked classes onto database tables by their plates. Spring marks its building blocks with the @Component family. The container discovers the marked classes and wires them together. That is annotation-driven wiring as the whole architecture of a program. None of these is taught here. Each is a doorstep. And every one of them is a plate, a target census and a RUNTIME read — exactly as this lesson built them.',
  },
  {
    kind: 'list',
    items: [
      'JUnit’s @Test — the runner invokes the marked methods: the leader-board tool’s exact shape.',
      'The persistence world’s @Entity and @Table — the tools map marked classes onto tables.',
      'Spring’s @Component family — the container discovers the marked classes and wires them together.',
    ],
  },
  {
    kind: 'para',
    text: 'The unit closes as it opened — on the club’s season. Lesson 5.1 priced the failure doors: the hierarchy, the checked refusal, the honest mean of the ratings census. Lesson 5.2 priced the resource discipline: the roster file, the streams, the reverse close order. And this lesson priced the wiring: the plates, the eye, the census of survival and landing places. The next stop is the unit’s review, where the three lessons are recited together. Beyond it waits chapter 6 — the collections and streams, where the annotated, wired club meets the shelves that will hold it. The naming convention of the founding season is retired, marked @Deprecated in spirit. The plate of 2026 is wired. And the roster now answers its own questions — in one line, to any tool that asks. You built that. Really.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The old roster carried three methods spelled lead-something: leadKalsubai, leadRajgad and leadCleanup. What is the honest census? And what does the old scan report?',
        options: [
          'Three lead duties — the spelling is the meaning, so all three count and the scan reports three honestly.',
          'One lead duty — only the Kalsubai line is true leading; the other two are support work.',
          'None — a naming convention marks nothing, so no method counts and the scan reports zero.',
          'Two lead duties — leadKalsubai and leadRajgad — and the scan, reading meanings rather than names, also reports two.',
          'Two lead duties — leadKalsubai and leadRajgad lead treks, leadCleanup is housekeeping. Yet the scan reports three, because it counts spellings, not meanings.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census: two true intents, one housekeeping liar, and a scan that over-reports at three — because it kept every name starting with lead. Option 0 is the convention’s own lie. Spelling is not meaning. That is the whole defect. Option 1 wrongly demotes leadRajgad, a true lead of the Rajgad fort trek. Option 2 over-corrects — a convention does mark; it just marks unreliably. The scan reported three, not zero. Option 3 invents a scan that reads meanings. The old tool read names only — and that is precisely why it lied.',
      },
      {
        q: 'The roster tool must read @LedCapable plates at run time, by reflection. Which retention must the declaration carry? And what happens if the meta-annotation is left off entirely?',
        options: [
          'SOURCE — the compiler keeps the plate alive and hands it to the tool for later reading.',
          'CLASS — the default, and the reflection eye reads CLASS plates without trouble.',
          'RUNTIME — the correct choice, and the default too, so leaving the meta-annotation off changes nothing.',
          'RUNTIME — the plate stays readable in the running program; left off, the rare CLASS default applies and reflection sees nothing.',
          'Any of the three — isAnnotationPresent reads SOURCE, CLASS and RUNTIME plates alike.',
        ],
        answer: 3,
        explain: 'Option 3 is the law. RUNTIME is the only shelf the reflection eye reads. And the silent default is CLASS — present in the class file, invisible to reflection, so the tool answers false. Option 0 confuses checking with survival. SOURCE plates are discarded after the compile, exactly as @Override’s are. Option 1 is the trap itself. CLASS is indeed the default — but the eye cannot read it. Option 2 is half right and fatally wrong: RUNTIME is correct, the default is not. Option 4 invents an eye it does not have. isAnnotationPresent answers false for everything below RUNTIME.',
      },
      {
        q: '@LedCapable(maxSeats = 24) sits on class Guide. The ordinary Trekker carries no plate. Predict the three verdicts of the wiring walk.',
        options: [
          'Guide answers true; Trekker answers true as well, since both are roster members; the read answers 24.',
          'Guide answers true; Trekker answers false; and getAnnotation on Trekker throws an exception for the missing plate.',
          'Guide answers true; Trekker answers false; and the full read on the Guide type — the plate, then its maxSeats element — answers 24.',
          'Guide answers false, because the plate belongs on a method; Trekker answers false; and the read answers 24 only by the default.',
          'Guide answers true; Trekker answers false; and led.maxSeats() answers 0, because maxSeats is a field the tool reads, not an element.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned walk: presence true on Guide, false on Trekker, and the value 24 read off the plate instance in one line. Option 0 invents membership-based wiring. The probe asks the Class object — and the Trekker type carries no plate. Option 1 mistakes the null return. getAnnotation hands back a reference to nothing, never an exception. The craft is ask first, read second. Option 3 misplaces the plate. It rides the type declaration — exactly what @Target(ElementType.TYPE) confines. Option 4 misreads the element. maxSeats() is a method-like element with default 24, not a field — and no path answers 0.',
      },
      {
        q: 'Which declaration creates the club’s annotation type, so that maxSeats carries the standing default 24?',
        options: [
          '@interface LedCapable { int maxSeats() default 24; }',
          'interface LedCapable { int maxSeats() default 24; }',
          '@class LedCapable { int maxSeats() = 24; }',
          '@interface LedCapable { int maxSeats = 24; }',
          'annotation LedCapable { int maxSeats() default 24; }',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned form. The @ on interface declares an annotation type. The element is method-like — int maxSeats() — with a default clause supplying 24 whenever a use omits it. Option 1 drops the @. It then declares an ordinary interface, where the line is not even legal — there, default marks default methods, not element fallbacks. Option 2 invents an @class keyword that does not exist. Option 3 writes a field-shaped constant. Annotation types declare elements, not fields — and it is the element maxSeats() that a use fills. Option 4 invents an annotation keyword. The language has none. The @interface pair is the whole trick.',
      },
      {
        q: 'Following the Effective Java verdict on markers: when is a marker INTERFACE the right choice over a marker annotation?',
        options: [
          'When the mark must also land on methods and fields — interfaces travel to every landing place.',
          'When you will write methods that accept only the marked objects — the marker becomes a parameter type the compiler checks, as Serializable does.',
          'When the mark must carry values, such as a seat ceiling of 24.',
          'When the tools must read the mark at run time by reflection.',
          'Never — marker annotations replaced marker interfaces when annotations arrived.',
        ],
        answer: 1,
        explain: 'Option 1 is the item 41 rule. A marker interface defines a type. So a parameter of that type refuses unmarked arguments at compile time — Serializable’s own trick. Option 0 reverses the strengths. Only classes and interfaces can implement an interface — so marks that must land on methods or fields force an annotation. Option 2 reverses the mechanism. Values live in annotation elements, and interfaces carry none. Option 3 names the annotation’s own strength. The RUNTIME read is exactly what an interface cannot give a tool. Option 4 is the claim the verdict exists to refuse. Both keep their jobs — each where its check happens: the compiler’s desk for the type, the tool’s eye for the metadata.',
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
            q: 'The naming-pattern census, recited. The old DutyBoard carried three methods spelled lead-something: leadKalsubai, leadRajgad, leadCleanup. State the honest census. Name the liar. And explain why the re-spelled leadKalsubai — one s short — failed without a single complaint.',
            solution: [
              'Take the three spellings as the pins hold them: leadKalsubai, leadRajgad and leadCleanup. Every one of them is a hit for the old scan, which kept names starting with lead.',
              'So, the honest census is two. leadKalsubai leads the Kalsubai day trek — the 500-rupee seat of 5.1’s refund walk. leadRajgad leads the Rajgad fort trek. Both are true intents.',
              'Now, name the liar. leadCleanup is the litter patrol — housekeeping, honest work, and no kind of leading. The scan counts it all the same. So the board over-reports by exactly one lie, $3 - 2 = 1$.',
              'Check the typo lane. The re-spelled leadKalsubai matches nothing, because a misspelled name simply is not the pattern. No error. No warning. And the Kalsubai leader line vanishes from the board.',
              'Hence the two failures every naming pattern carries. It over-counts meanings it cannot read. And it fails silently on the spellings it cannot match. Neither failure says a word.',
            ],
            answer: '3 spelled, 2 meant — leadCleanup is the liar; the re-spelled line failed silently because a misspelled name just is not the pattern, and no tool ever complains.',
          },
          {
            q: 'The declaration, token by token. Write the club’s annotation type in the bare pinned form. Then write the meta-annotated form a tool-readable plate needs. Say what the @ does, what shape an element has, and what the default 24 means for a bare use.',
            solution: [
              'Take the bare form: @interface LedCapable { int maxSeats() default 24; } — one annotation type, one element, one default.',
              'So, the @ before interface declares an annotation type — a mark to be applied to declarations, never implemented as a contract. It files as LedCapable.java and compiles to LedCapable.class — the ch. 1 census riding unchanged.',
              'Now, the element. int maxSeats() looks exactly like a method with no parameters and no body — a value slot the use may fill. default 24 is what answers when the use does not fill it: the standing seat ceiling the 4.2 contract census pinned.',
              'Check the bare use. @LedCapable alone on a class is legal. The reader still calls led.maxSeats() and hears 24 — the default fills every omission.',
              'Hence the tool-readable form. Add @Retention(RetentionPolicy.RUNTIME), so the plate survives into the running program. And add @Target(ElementType.TYPE), so it may land on types only.',
            ],
            answer: '@interface LedCapable { int maxSeats() default 24; } — the @ declares the annotation type, the element is method-like, and the default 24 answers every bare use; RUNTIME retention and a TYPE target make the plate tool-readable.',
            figures: [
              {
                caption: 'The declaration plate — the @interface form, the method-like element with its default 24, and the two use registers beside it.',
                svg: jav53DeclSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The wiring walk. The plate @LedCapable(maxSeats = 24) sits on class Guide; the ordinary Trekker carries no plate. Predict isAnnotationPresent on both classes. Say what getAnnotation returns on each, and the value led.maxSeats() answers. And say what changes if the use had been the bare @LedCapable.',
            solution: [
              'Take the two types as marked. Guide carries the plate on its type declaration. The Trekker type carries none — its contracts, by the 4.2 census, are Refundable only.',
              'So, probe both types. The isAnnotationPresent read answers true on Guide — the plate is there. It answers false on Trekker, which never carried one.',
              'Now, read both. getAnnotation returns the LedCapable plate instance on Guide. It returns null on Trekker — a reference to nothing, never an exception. So the tool asks first and reads second.',
              'Check the value. The getAnnotation read on Guide hands back the plate. Asking it maxSeats() answers 24 — the wiring layer in one line, the value the use spelled.',
              'Hence the bare use changes nothing the tool can see. @LedCapable alone still reads 24, because the default fills the omission. Spelling the element out was documentation, not difference.',
            ],
            answer: 'Guide true, Trekker false; the plate instance versus null; led.maxSeats() answers 24 — and the bare use answers the same 24 by its default.',
          },
          {
            q: 'The retention census. Name the three levels. Place @Override and the club’s LedCapable on their shelves. And say exactly what the roster tool reads if the LedCapable declaration forgets @Retention(RetentionPolicy.RUNTIME) altogether.',
            solution: [
              'Take the census: three levels — SOURCE, CLASS and RUNTIME — and one eye, reflection, which reads RUNTIME plates only.',
              'So, place the first witness. @Override is SOURCE. The compiler checks the override and throws the plate away. Nothing of it rides into the class file.',
              'Now, place the second. LedCapable must be RUNTIME. The roster tool reads it at run time, while building the board. So its declaration carries @Retention(RetentionPolicy.RUNTIME).',
              'Check the forgotten meta-annotation. The silent default is CLASS. The plate is written into the class file yet stays invisible to reflection. So isAnnotationPresent answers false — even though the source plainly carries the plate.',
              'Hence the standing law for every tool-read plate: @Retention(RetentionPolicy.RUNTIME), written as a reflex. The annotation era’s own silent failure is the default shelf.',
            ],
            answer: 'SOURCE — @Override, discarded after the compile; CLASS — the unseen default; RUNTIME — LedCapable, the tool’s shelf; forgotten, the declaration lands on CLASS and the tool reads nothing.',
          },
          {
            q: 'The targets census. A new club annotation is declared @Target({ElementType.METHOD, ElementType.TYPE}). List the places it may and may not land. Predict the compiler’s verdict on a misplaced field use. And say what the old naming convention could ever have refused.',
            solution: [
              'Take the census from the braces. The annotation may mark method declarations and type declarations — the two ElementTypes named in the set.',
              'So, it may not land on fields or parameters. Those landing places have values of their own — ElementType.FIELD, ElementType.PARAMETER — and neither is in this set.',
              'Now, the misplaced use. The annotation on a field declaration is a compile error, refused on the spot. The guard is the compiler’s. And it is an error, not a warning.',
              'Check the convention’s verdict. The old naming pattern could refuse nothing. The lead- spelling could be pasted onto any name anywhere. And no tool ever said no.',
              'Hence the trade the plate makes good: confinement. The same mechanism that refuses the typo refuses the misplacement. Both refusals happen at compile time.',
            ],
            answer: 'Methods and types — yes; fields and parameters — no, a compile error; and the convention, having no compiler behind it, could never refuse anything.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The item 40 law, priced at the check-in desk. Divya writes public boolean equals(Member other) for the roster, and believes she has overridden equals. The desk drops the five roster objects plus one duplicate Divya record into a set of Member. Predict the set’s size with her slip, and with a true override. And say exactly how @Override catches the slip.',
            solution: [
              'Take the two signatures. equals(Member other) is a new signature — an overload. The inherited equals takes an Object. The slip never touches the inherited method.',
              'So, with the slip the set calls the inherited equals, which compares references. The duplicate Divya record is a distinct object. Nothing is refused. The set counts 6 — five members plus one duplicate.',
              'Now, with a true override — equals(Object o), calling super.equals first and then the fields, the ch. 4 craft — the duplicate is recognised as equal and refused. The set counts 5, the roster census.',
              'Check the annotation. Write @Override above her slipped signature, and the compiler refuses it: the method does not override or implement a supertype method. A compile error at the desk — not a wrong count in the season.',
              'Hence the item 40 law: every override carries @Override. The annotation is one line. And it is the only line standing between 5 and 6.',
            ],
            answer: '6 with the slip — the inherited reference-equality refuses nothing; 5 with the true override; and @Override turns the slip into a compile error on the spot.',
          },
          {
            q: 'The item 41 verdict, priced at the archive desk. The club wants one door that accepts only member sheets marked storable, and one tool that discovers lead-capable classes at run time. Choose marker interface or marker annotation for each. Justify with where each check happens. And name the standard library’s standing marker-interface witness.',
            solution: [
              'Take the archive door. It is a method that accepts only marked objects. The mark belongs on the type — because the check belongs to the compiler.',
              'So, choose the marker interface for the door. A parameter of the marker type refuses every unmarked sheet at compile time. Serializable is the standard library’s standing witness of exactly this trick.',
              'Now, take the wiring tool. It must discover classes at run time, by reflection. The check belongs to the eye — so the mark must be readable where the eye reads.',
              'So, choose the annotation with RUNTIME retention for the tool. It is a plate on the type, read by isAnnotationPresent and getAnnotation — metadata the tool reads, never a type the compiler checks.',
              'Check the division of labour. The interface defines a type the compiler checks. The annotation marks metadata the tools read. That is item 41’s both-keep-their-jobs verdict, priced on the club’s two desks.',
              'Hence the rule of thumb the verdict leaves behind. Will you write methods that accept only the marked objects? Reach for the interface. Must the mark reach where no interface can? Reach for the plate.',
            ],
            answer: 'The archive door takes a marker interface — a compiler-checked type, as Serializable witnesses; the discovery tool takes a RUNTIME annotation — tool-read metadata; both keep their jobs.',
            figures: [
              {
                caption: 'The marker interface versus the marker annotation — Serializable’s compile-time type check beside the plate’s run-time read.',
                svg: jav53MarkerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 5R part part-jav5R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three content seats as    */
/* stations on one trail (the failure doors → the resource discipline  */
/* → the wiring layer), with the unit’s two emblems beneath — the      */
/* exception tree and the wiring read — and the trail continuing to    */
/* chapter 6.                                                          */
/* ------------------------------------------------------------------ */

function jav5RMapSvg(): string {
  const stations = [
    {
      chip: '5.1', title: 'Failure doors',
      law1: 'Throwable → Error + Exception', law2: 'checked: catch or declare',
      w1: 'refund 500 · 250 · refused', w2: 'ratings 21 · mean 4.2'
    },
    {
      chip: '5.2', title: 'Resource discipline',
      law1: 'the close called automatically', law2: 'opened A, B, C — closed C, B, A',
      w1: '5 lines · fees 10,400 · mean 2,080', w2: 'the rider: getSuppressed()[0]'
    },
    {
      chip: '5.3', title: 'Wiring layer',
      law1: '@interface + RUNTIME retention', law2: 'reflection reads the metadata',
      w1: '4 standing · maxSeats 24', w2: 'the lie: 3 spelled, 2 meant'
    }
  ]
  const xs = [36, 368, 700]
  let s = '<svg viewBox="0 0 1092 330" role="img" aria-label="Unit 5 concept map: three stations on one trail. Station 5.1 Failure doors: Throwable to Error plus Exception, checked means catch or declare; witnesses refund 500, 250, refused; ratings 21, mean 4.2. Station 5.2 Resource discipline: the close called automatically, opened A, B, C closed C, B, A; witnesses 5 lines, fees 10,400, mean 2,080; the rider getSuppressed index 0. Station 5.3 Wiring layer: the interface annotation plus RUNTIME retention, reflection reads the metadata; witnesses 4 standing annotations, maxSeats 24; the lie, 3 spelled, 2 meant. Two emblem panels below: emblem 1 the exception tree — Throwable to Error plus Exception, Exception to RuntimeException plus the checked rest, RefundDeniedException checked, RatingBugException unchecked. Emblem 2 the wiring read — Guide isAnnotationPresent LedCapable true, getAnnotation reading maxSeats 24, the ordinary Trekker false. The trail continues to chapter 6.">'
  s += '<defs><marker id="j5rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — what happens when the trip goes wrong</text>'
  s += '<text x="972" y="118" font-size="12" fill="#64748b">to ch.6</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  s += '<line x1="168" y1="182" x2="168" y2="218" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>'
  s += '<line x1="832" y1="182" x2="832" y2="218" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>'
  s += '<rect x="36" y="218" width="500" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="48" y="238" font-size="13" fill="#dc2626" font-weight="700">emblem 1 — the exception tree</text>'
  s += '<text x="48" y="258" font-size="12" fill="#334155">Throwable → Error + Exception</text>'
  s += '<text x="48" y="276" font-size="12" fill="#334155">Exception → RuntimeException + the checked rest</text>'
  s += '<text x="48" y="294" font-size="12" fill="#334155">RefundDeniedException — checked · RatingBugException — unchecked</text>'
  s += '<rect x="576" y="218" width="500" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>'
  s += '<text x="588" y="238" font-size="13" fill="#7c3aed" font-weight="700">emblem 2 — the wiring read</text>'
  s += '<text x="588" y="258" font-size="12" fill="#334155">Guide.class.isAnnotationPresent(LedCapable.class) — true</text>'
  s += '<text x="588" y="276" font-size="12" fill="#334155">LedCapable led = Guide.class.getAnnotation(LedCapable.class);</text>'
  s += '<text x="588" y="294" font-size="12" fill="#334155">led.maxSeats() == 24 · the ordinary Trekker — false</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 5.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'jav-annotations-wiring-layer',
  number: '5.3',
  title: 'Annotations: the Wiring Layer',
  concepts: [
    'the roster tool’s old answer was a naming convention: any method spelled lead-something means lead-capable — THE NAMING-PATTERN LIE: the old roster carried 3 methods spelled lead-something (leadKalsubai, leadRajgad, leadCleanup) but only 2 meant it; a misspelled convention fails SILENTLY',
    'THE STANDING CENSUS CASHED: @Override (the typo-catcher), @FunctionalInterface (the one-abstract-method verifier), @SuppressWarnings (the raw-type silencer), @Deprecated (the sunset marker — the compiler warns at every use) — four standing annotations, each doing work the naming convention cannot',
    'THE DECLARATION: @interface LedCapable { int maxSeats() default 24; } — the annotation TYPE declared like an interface with an @; the elements look like methods with defaults; the use @LedCapable(maxSeats = 24) on class Guide',
    'THE WIRING: reflection reads runtime annotations — Guide.class.isAnnotationPresent(LedCapable.class) true; the ordinary Trekker false; LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24; THE RETENTION CENSUS: SOURCE / CLASS / RUNTIME; THE TARGETS census: @Target({ElementType.METHOD, ElementType.TYPE}) — the misplaced use a compile error',
    'the craft close: the EJ verdicts — item 39 prefer annotations to naming patterns; item 40 consistently use @Override; item 41 marker interfaces (Serializable) versus annotations — both keep their jobs; the ecosystem wiring named as doorsteps only: @Test, @Entity / @Table, @Component',
  ],
  objectives: [
    'price the naming convention against the annotation on the roster (3 spelled, 2 meant)',
    'expand the standing census and say what each annotation checks',
    'declare an annotation type with an element and a default, and use it',
    'wire a tool by reflection: isAnnotationPresent, getAnnotation, the element read',
    'place an annotation on the retention ladder and say who can read it',
  ],
  prerequisites: [
    'jav-checked-unchecked-priced',
    'jav-try-with-resources-io-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}

