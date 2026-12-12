import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE NAMING-PATTERN LIE: the old DutyBoard's three   */
/* lead-spelled methods (two true intents, one housekeeping liar),     */
/* the old tool's startsWith scan that counted three, and the          */
/* re-spelled line that failed in silence.                             */
/* ------------------------------------------------------------------ */

function jav53LieSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 560" role="img" aria-label="The naming-pattern lie. The old DutyBoard class carries three methods spelled lead-something: leadKalsubai, which leads the Kalsubai day trek, a true lead duty; leadRajgad, which leads the Rajgad fort trek, a true lead duty; and leadCleanup, the litter patrol, housekeeping, not leading. The old roster tool scans getDeclaredMethods and keeps names starting with lead: its verdict is 3 lead duties, while the honest census is 2 — the cleanup line is the lie, and nobody is told. Below, the silent failure of a later season’s re-spelling: leadKalsubai, one s short, matches nothing — no error, no warning, and the Kalsubai leader line vanishes from the board. The law strip: the convention lies, 3 spelled against 2 meant, and the typo fails in silence.">`)
  parts.push(`<defs><marker id="jav53aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the old roster’s naming-pattern scan — 3 spelled, 2 meant</text>`)
  // the DutyBoard plate
  parts.push(`<rect x="40" y="48" width="420" height="300" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="250" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class DutyBoard — the 2016 board</text>`)
  const rows = [
    { y: 92, name: 'leadKalsubai()', verdict: 'leads the Kalsubai day trek — a true lead duty', color: '#059669' },
    { y: 164, name: 'leadRajgad()', verdict: 'leads the Rajgad fort trek — a true lead duty', color: '#059669' },
    { y: 236, name: 'leadCleanup()', verdict: 'the litter patrol — housekeeping, NOT leading', color: '#d97706' },
  ]
  for (const r of rows) {
    parts.push(`<rect x="60" y="${r.y}" width="380" height="64" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="250" y="${r.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${r.name}</text>`)
    parts.push(`<text x="250" y="${r.y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${r.color}">${r.verdict}</text>`)
  }
  parts.push(`<text x="250" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">three spellings — the scan counts names, not meanings</text>`)
  // the tool plate
  parts.push(`<rect x="520" y="48" width="260" height="300" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="650" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the old roster tool</text>`)
  parts.push(`<text x="650" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">scans DutyBoard.class</text>`)
  parts.push(`<text x="650" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">getDeclaredMethods()</text>`)
  parts.push(`<text x="650" y="144" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">keep startsWith("lead")</text>`)
  parts.push(`<rect x="540" y="164" width="220" height="76" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.0"/>`)
  parts.push(`<text x="650" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">scan verdict: 3 lead duties</text>`)
  parts.push(`<text x="650" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the honest census: 2</text>`)
  parts.push(`<text x="650" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the count over-reports by one —</text>`)
  parts.push(`<text x="650" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the cleanup line is the lie</text>`)
  parts.push(`<text x="650" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and nobody is told</text>`)
  // the scan arrows
  parts.push(`<line x1="464" y1="124" x2="516" y2="124" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53aArrow)"/>`)
  parts.push(`<line x1="464" y1="268" x2="516" y2="268" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53aArrow)"/>`)
  // the silent-failure lane
  parts.push(`<rect x="40" y="372" width="740" height="88" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="410" y="396" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the silent failure — a later season’s re-spelling</text>`)
  parts.push(`<text x="410" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">leadKalsubai — one s short — the scan finds nothing, and no tool complains</text>`)
  parts.push(`<text x="410" y="444" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no error · no warning · the Kalsubai leader line simply vanishes from the board</text>`)
  // the law strip
  parts.push(`<rect x="24" y="484" width="772" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="506" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the convention LIES — 3 spelled · 2 meant · the scan prints three</text>`)
  parts.push(`<text x="410" y="526" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and the typo fails in silence — a misspelled name just is not the pattern</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53a: Block[] = [
  {
    kind: 'heading',
    text: 'The old answer: a naming convention that lies',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club of Pune, founded in 2016, is ten seasons deep in club year 2026, and its software has grown with it. Lesson 5.1 priced the failure doors — the exception hierarchy from Throwable down, the checked RefundDeniedException that refuses a refund on departure day, the ratings census with its honest mean 4.2. Lesson 5.2 taught the resource discipline — the roster file roster.txt, five lines, five fees summing 10,400 rupees, read the try-with-resources way and closed in the reverse order of opening. This lesson owns the chapter’s third and last question, the one the committee asks before any of that machinery runs: which members may lead a trip? The answer has to reach a running program without a human reading every class aloud, and the layer that carries such answers has a name worth learning cold — the wiring.',
  },
  {
    kind: 'para',
    text: 'The club’s first answer was drafted in the founding season, and it is the answer most organisations reach for first: a naming pattern, a rule that asks the spelling of a name to carry the meaning of a fact. The old duty board — one catch-all class named DutyBoard — recorded the season’s work as methods, and the convention ruled that any method spelled lead-something recorded a lead duty, work that only a lead-capable member may take. The board carried three such spellings: leadKalsubai, leadRajgad and leadCleanup. The old roster tool scanned the names, matched the convention, and printed its verdict: three lead duties on the season. The committee read the board and believed it.',
  },
  {
    kind: 'para',
    text: 'That belief was misplaced, and the census says exactly how. Only two of the three spellings meant it. The method leadKalsubai truly leads the Kalsubai day trek — the trek whose 500-rupee seat walked the refund ladder of 5.1 — and leadRajgad truly leads the Rajgad fort trek. But the third, leadCleanup, is the litter patrol: honest, necessary, housekeeping — and nothing whatsoever to do with leading a trip. The old tool’s mechanism was not even naive: it used reflection, the facility by which a running program inspects its own loaded classes, to walk DutyBoard’s declared methods, and it kept every name starting with lead. Three names in, three names out — the scan was perfectly faithful to its rule, and the rule was perfectly blind to the truth. A spelling cannot carry meaning, only itself, so the convention had no way to know that one of its three hits was a lie.',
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
    text: 'The second defect is quieter than the first, and the club paid for it one later season. A refactor re-spelled the Kalsubai line — leadKalsubai, one s short — and the board never showed it again. The scan found nothing: the name simply was not the pattern, and no error, no warning, no hint of any kind was produced anywhere. The Kalsubai leader line was missing from the board for a whole season before a trekker noticed the gap. This is the deepest danger of a naming pattern: it fails silently. A misspelled convention name does not break the program — it just quietly is not the convention, and the lie compounds: the board that over-counted the cleanup crew now under-counts the Kalsubai lead, both mistakes invisible, both uncounted by anything.',
  },
  {
    kind: 'list',
    items: [
      'Typos fail silently — a misspelled name matches nothing, and no error, no warning and no tool ever says a word.',
      'Nothing confines the pattern to the right places — the spelling can be pasted onto a class name, a field, a parameter, anywhere, and the convention cannot refuse any of them.',
      'The pattern carries no values — a spelling can mark that something is a lead duty, but it can never say that this leader’s ceiling is 24 seats; a convention marks, it never measures.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The naming pattern’s three ways to fail',
    text: 'The census lie: three methods matched the convention, but only two meant it — leadCleanup is housekeeping — so every board over-reported by exactly one. The typo lie: the re-spelled leadKalsubai matched nothing, and the board silently under-reported. The confinement lie: nothing stops the convention’s spelling from being pasted where it means nothing — a class named LeadCoordinator hopes its way into the scan, and no tool refuses it. Under all three runs one law, and it is this section’s verdict: a promise enforced only by spelling is enforced by nobody.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Naming pattern',
        def: 'A convention that asks the spelling of an identifier to carry a fact about the program — any method spelled lead-something is a lead duty. It has no compiler behind it, so it can be misspelled silently, pasted anywhere, and it carries no values.',
      },
      {
        term: 'Silent failure',
        def: 'A failure that produces no error and no warning — the re-spelled leadKalsubai simply is not the pattern, so the scan quietly omits it. The most dangerous failures in software are the silent ones, and naming patterns invite them by design.',
      },
      {
        term: 'Lead duty',
        def: 'Work that only a lead-capable member may take — leading a trek. The old board recorded lead duties by spelling; the modern roster records lead capability as a plate on the Guide type itself.',
      },
      {
        term: 'Annotation',
        def: 'A metadata mark attached to a declaration — a class, a method, a field — written in the source and readable by tools. It changes no semantics; it changes what the tools can know.',
      },
      {
        term: 'Metadata',
        def: 'Data about the code rather than behaviour of the code — what a declaration is for, who may use it, what ceiling it carries. Annotations are metadata made machine-readable.',
      },
      {
        term: 'Wiring layer',
        def: 'The practice of attaching facts to declarations as annotations and having tools read those facts — the compiler at compile time, reflection-driven tools at run time. This lesson’s title and its subject.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the naming convention against the annotation on the roster',
    steps: [
      'Take the old census exactly as the pins hold it: three methods spelled lead-something — leadKalsubai, leadRajgad, leadCleanup — of which only two are true lead duties, because leadCleanup is the litter patrol. Price the convention first: what does the old tool print?',
      'So, the convention’s answer is three. The scan counts spellings, and leadCleanup is spelled exactly like a lead duty while meaning housekeeping, so the board over-reports by $3 - 2 = 1$ lie — and no tool can find it, because the lie lives in a meaning the spelling never carried.',
      'Now, price the annotation: the plate @LedCapable(maxSeats = 24) is placed on class Guide and on nothing else. A misspelled use — @LedCapalbe, say — names no declared annotation type, so the class does not compile at all: the typo either compiles on the right class or does not compile. There is no third outcome.',
      'Check the members walk: the modern tool asks each of the five roster members’ classes, and exactly the two tier-G members — Asha and Esha, the guides — answer true, the 2-of-5 census ch. 4 pinned riding the wiring unchanged. The board carries two names, both true.',
      'Hence the pricing: the convention answers three duties, one of them a lie, and never notices its own typo; the annotation answers two members, both true, and refuses to compile on any typo. The honest wiring costs the same one line of use — and lies about nothing.',
    ],
    answer: 'The convention reports 3 lead duties with only 2 true intents and fails silently on its typo; the annotation marks class Guide alone, the board lists the 2 guides Asha and Esha of the 5-member roster, and a misspelled use does not compile at all.',
  },
  {
    kind: 'equation',
    latex: '3 - 2 = 1',
    note: 'The naming-pattern census priced: three spellings, two true intents — every board the old tool printed carried exactly one lie, and no scan could ever have found it, because the lie lived in the meaning the spelling never carried.',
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
    text: 'The club never needed this lesson to meet annotations — it has been using four of them since chapter 4, and the standing census can now be cashed in one place. First, @Override, met in ch. 4 as the typo-catcher: it sits on the Guide re-pricing of annualFee — the guide discount pinned there — and asks the compiler to verify that the signature genuinely overrides a supertype method. A one-letter slip in the method name would otherwise declare a brand-new, unrelated method, silently; with the annotation, the same slip is a compile error at the scene. The compiler, not a convention, keeps the promise.',
  },
  {
    kind: 'para',
    text: 'Second, @FunctionalInterface, met in 4.2 as the one-abstract-method verifier: it sits on the club’s Permitted contract, whose single abstract promise is canLead(), and it turns any edit that adds a second abstract method into a compile error the moment the edit is typed. Third, @SuppressWarnings, met in 4.3 as the raw-type silencer: the raw form of a shelf — the pre-generics spelling that compiles with an unchecked warning — can be silenced in exactly one honest place by annotating the method that must keep the legacy door. The warning is not deleted; it is answered, in writing, by the programmer who accepted the risk.',
  },
  {
    kind: 'para',
    text: 'Fourth, @Deprecated, new to this lesson: the sunset marker. A member marked @Deprecated still compiles and still runs — but the compiler warns at every use, everywhere, until the last caller is retired. The club could have used it to bury the naming convention itself: mark the old convention-following method with @Deprecated, and every future caller is told, at every call, that the door is closing. Notice what all four annotations have in common, because it is the entire answer to the naming pattern: each is a promise the compiler checks. No spelling discipline, no human vigilance — a machine-enforced fact about the code, checked at the moment the code is written.',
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
    text: 'An annotation is metadata: data about the code, attached to a declaration, written in the code itself. An annotation changes no semantics — the marked member compiles and runs exactly as it would unmarked, a fact this lesson will keep pricing. What it changes is what tools can know: the compiler is merely the first and most familiar tool, and the probes of the coming sections extend the same idea to tools that run after the compile. A naming pattern, by contrast, is metadata only in the eye of a reader who happens to know the convention — which is to say, in nobody’s eye reliably.',
  },
  {
    kind: 'para',
    text: 'The standing four are gifts of the standard library, read-only, their meanings fixed by the language itself. But the club’s own fact — which members may lead, and with what seat ceiling — is not a fact the library could anticipate, and 2016’s answer to it was a spelling. What the club needs is a plate of its own: a type-level mark that carries a value, lands where it is told to land, and can be read by the roster tool at run time. Declaring that plate is the next section’s single move, and it takes one line more than the convention ever did — the @ before the interface.',
  },
]
