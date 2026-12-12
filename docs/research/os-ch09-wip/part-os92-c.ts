import type { Block } from '../../../src/data/library/types'

// ==================== seat 9.2, part c — The Security Mechanism Census ====================
// Figure builder: THE PAM STACK (the four modules with their required/requisite verdicts) — used as this part’s body figure and in two exercise solutions.

function os92PamStackSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const mods: [string, string, string, boolean][] = [
    ['line 1', 'pam_securetty', 'required — keeps counting · verdict: PASS', false],
    ['line 2', 'pam_unix', 'required — keeps counting · verdict: PASS', false],
    ['line 3', 'pam_tally', 'required — keeps counting · verdict: PASS', false],
    ['line 4', 'pam_nologin', 'requisite — stops the count · verdict: FAIL', true],
  ]
  const modSvg = mods
    .map(([line, name, verdict, fail], i) => {
      const y = 46 + i * 78
      return `<rect x="30" y="${y}" width="350" height="58" rx="8" fill="${fail ? '#ffedd5' : '#fef3c7'}" stroke="${fail ? '#dc2626' : '#16a34a'}" stroke-width="${fail ? 1.8 : 1.4}"/>
  <text x="46" y="${y + 24}" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>
  <text x="46" y="${y + 44}" font-size="9.5" font-weight="${fail ? 700 : 400}" fill="${fail ? '#dc2626' : '#65a30d'}" ${F}>${verdict}</text>
  <text x="368" y="${y + 24}" text-anchor="end" font-size="9" font-weight="700" fill="#d97706" ${F}>${line}</text>${
        i < 3
          ? `
  <line x1="205" y1="${y + 58}" x2="205" y2="${y + 74}" stroke="#d97706" stroke-width="1.6" marker-end="url(#os92paA)"/>`
          : ''
      }`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 414" role="img" aria-label="The PAM stack: four modules walked top to bottom — pam_securetty required with verdict pass, pam_unix required with verdict pass, pam_tally required with verdict pass, then pam_nologin requisite with verdict fail, drawn red. Right panels ledger the walk: required keeps counting, requisite stops the count; all four modules execute because the requisite is last; the three required modules accumulate their pass verdicts; the requisite failure aborts the login and the verdict is deny. The bottom band: login hands the question to PAM, PAM walks the stack, PAM returns one verdict." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os92paA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE PAM STACK — FOUR MODULES, ONE VERDICT</text>

  ${modSvg}

  <rect x="404" y="46" width="328" height="104" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="568" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${F}>THE CONTROL CENSUS</text>
  <text x="568" y="90" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>required — a failure is recorded, the walk keeps counting</text>
  <text x="568" y="106" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>requisite — a failure stops the count and aborts on the spot</text>
  <text x="568" y="126" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>sufficient — a success stops the stack happy (not used here)</text>

  <rect x="404" y="166" width="328" height="100" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="568" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>THE WALK, LEDGERED</text>
  <text x="568" y="210" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>all four modules execute — the requisite is last</text>
  <text x="568" y="226" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>the three required modules accumulate their pass verdicts</text>
  <text x="568" y="246" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626" ${F}>the requisite failure aborts the login — the verdict is DENY</text>

  <rect x="404" y="282" width="328" height="56" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="568" y="302" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>THE PASS CANNOT RESCUE THE FAIL</text>
  <text x="568" y="322" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>three accumulated passes and one requisite failure — the failure wins</text>

  <rect x="28" y="354" width="704" height="48" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="376" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>THE FUNCTION BEHIND THE WALK — auth: can this user log in?</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#166534" ${F}>login hands the question to PAM · PAM walks the stack · PAM returns one verdict</text>
</svg>`
}

export const blocks92c: Block[] = [
  { kind: 'heading', text: 'The PAM Stack: Our Own Walk' },
  {
    kind: 'para',
    text: 'Why does the login program not simply read shadow and compare hashes? It could — and so could ssh, the screen saver, the mail server, and every other program that ever asked who is there. The naive answer — every program builds its own authentication — was the horror that motivated the design: a hundred hand-rolled password checks, each with its own bugs, none of them upgradable, and a new authentication scheme meaning a new edit to every program on the machine. The fix is PAM — pluggable authentication modules — a framework of shared libraries that the application hands the user to. The application asks PAM to perform a function; PAM walks a configured stack of modules and returns one verdict. And this is ch.8’s craft deepening: the login program you met there does its real authentication work through PAM, and the setuid tools of the last section consult it too.',
  },
  {
    kind: 'para',
    text: 'PAM answers four function types — auth (authenticate this user), account (is the account permitted this service), session (set up or tear down per-session work), and password (change the credential). The configuration lives in /etc/pam.d, one file per application, and each line has three fields: a function type, a control argument, and a module. Function and module work as a pair — the same module can behave differently per function, checking a password under auth and setting one under password. And the lines STACK: one function’s file runs several lines in order, with the control argument saying what each verdict is worth. The control census has three simple flags. sufficient: a success is enough — stop the stack happy. requisite: a failure is final — stop the stack now. required: the verdict is recorded and the walk keeps counting — a required failure dooms the outcome, but the remaining lines still run, so the caller learns only THAT the login failed, never WHICH line failed.',
  },
  {
    kind: 'para',
    text: 'Here is this lesson’s own stack — ours, composed for the walk, on banked ground. Four modules in order. pam_securetty (required) — root may log in only from terminals the policy trusts, the first gate a would-be administrator meets. pam_unix (required) — the classic password check against the hash store, the salt arithmetic of the last section doing its work. pam_tally (required) — the failed-attempt counter, the brake that makes brute force expensive. pam_nologin (requisite) — the maintenance lock, which fails whenever the system has declared that nobody logs in today. On this walk the first three pass and the fourth fails. What does PAM do?',
  },
  {
    kind: 'figure',
    caption: 'The PAM stack. The four modules walked top to bottom: pam_securetty, pam_unix, pam_tally — each required, each passing, the count continuing — and pam_nologin, the requisite, failing in red. The right panels ledger the walk: required keeps counting, requisite stops the count; all four modules execute because the requisite is last; the three required passes accumulate but cannot rescue the failure; the verdict is DENY.',
    svg: os92PamStackSvg(),
  },
  {
    kind: 'para',
    text: 'Walk it with the census. Line one: pam_securetty passes, and its flag is required — the pass is recorded, the count continues. Line two: pam_unix passes — required again; the passes accumulate. Line three: pam_tally passes — required again; three passes now sit on the ledger, and nothing in the census of required has stopped anything. Line four: pam_nologin fails, and its flag is requisite — a requisite failure stops the count and aborts immediately. But notice what the abort means here: pam_nologin is the LAST line, so by the time it fails, all four modules have executed. The three accumulated passes cannot rescue the stack — the requisite’s failure is decisive — so PAM returns DENY, and login refuses the session. That is the pinned walk word for word: all four execute; the requisite aborts after all four; the three required modules accumulate.',
  },
  {
    kind: 'algorithm',
    title: 'The PAM stack verdict — the walk',
    lines: [
      { code: 'line 1: pam_securetty (required) — verdict PASS', note: 'required keeps counting: the pass is recorded, the walk continues' },
      { code: 'line 2: pam_unix (required) — verdict PASS', note: 'the second required pass accumulates on the ledger' },
      { code: 'line 3: pam_tally (required) — verdict PASS', note: 'the third required pass accumulates; nothing has stopped the walk' },
      { code: 'line 4: pam_nologin (requisite) — verdict FAIL', note: 'the requisite stops the count: the failure aborts the login immediately' },
      { code: 'return DENY to the application', note: 'all four modules executed; the three accumulated passes cannot rescue a requisite failure' },
    ],
    note: 'The control census in one line: required keeps counting — requisite stops the count. Which flag a line carries is policy; what each flag does is mechanism — 9.1’s load-bearing split, returned at the login gate.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The PAM verdict.',
    steps: [
      'Take the stack as pinned: pam_securetty required, pam_unix required, pam_tally required, pam_nologin requisite — with the first three passing and the fourth failing.',
      'So, run lines one through three: each is required, so each verdict lands on the ledger and the walk continues — required never stops anything, pass or fail.',
      'Now, line four: pam_nologin fails under the requisite flag, and requisite means stop — the count ends here and the abort fires.',
      'Check the order: the requisite is the last line, so "stop here" and "run everything first" are the same statement — all four modules have executed, and the ledger reads three passes, one decisive failure.',
      'Hence the verdict: DENY — the three required passes accumulate, but accumulation is not a vote; the requisite failure wins, and login hands back the refusal.',
    ],
    answer: 'all four modules execute; the three required passes accumulate; the requisite failure aborts the login — PAM returns DENY.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why stacks at all',
    text: 'One check is one point of failure and one policy forced on every application. A stack composes: the secure-terminal rule, the password check, the attempt counter, and the maintenance lock are four independent modules, each replaceable without touching the others — swap the password module for a biometric one and the other three lines never notice. The stack is 9.1’s mechanism-versus-policy split worn as an interface: the flags are the mechanism, the file is the policy, and an administrator edits policy without ever rewriting mechanism.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'PAM (pluggable authentication modules)', def: 'a shared-library framework: the application hands authentication to a configurable stack of modules instead of building its own check.' },
      { term: 'control argument', def: 'the flag that says what a module’s verdict is worth: required keeps counting, requisite stops the count, sufficient stops it happy.' },
      { term: 'requisite', def: 'the abort flag — a failure returns immediately, and nothing after the line runs.' },
    ],
  },
  { kind: 'heading', text: 'The Defense Census' },
  {
    kind: 'para',
    text: 'With the threats priced, close with what a manager actually runs. The organizing theory is defense in depth: more layers beat fewer layers, because any single layer can fail — the castle with a garrison, a wall, and a moat beats the castle with a wall. The four-level chain from the opening returns here as the surveyor’s map — physical, network, operating system, application — and the human factor sits beside it: even an authorized user can be duped, which is why education is on the checklist and why the strongest lock loses to a borrowed key. The census that follows is the standard checklist, and every item answers a row of the threat census opened at the top of this lesson.',
  },
  {
    kind: 'para',
    text: 'Virus protection is the signature and the heuristic. The signature defense scans for known patterns — the bytes that make up a known virus — and disinfects what it recognizes; its honesty is that it knows only what it has seen, which is why polymorphic viruses, which change their bytes each time they copy, force the scanners toward families of patterns rather than single fingerprints. The heuristic defense watches behavior instead: a process opening an executable file for writing is suspicious unless it is a compiler, and code run in a watched sandbox reveals its intentions before it is allowed out unmonitored. The arms race between the two halves of that scanner is the census’s living edge — the defenders publish, the malware mutates, and the catalog grows.',
  },
  {
    kind: 'para',
    text: 'Auditing and logging are the record — and the record is a defense. Authentication failures and authorization failures tell the story of an attempt in progress: the same account missing its password all night is a dictionary attack writing its own confession. Accounting anomalies catch what the guards missed — one of the early UNIX break-ins was caught not by any guard at all but by an accountant’s eye on the billing logs, a mismatch too small to be anything but an intruder. The cost is honest: logging everything eats performance and floods the reader, so the craft is logging the suspicious selectively and reading the trail often — a log nobody reads is a diary, not a defense.',
  },
  {
    kind: 'para',
    text: 'Intrusion detection is the census of the unusual, and it comes in two temperaments. Signature-based detection matches known-bad patterns — the string that names a known attack against a UNIX system, the shape of a known exploit; it is precise, and it is blind to anything invented after its signatures were written — the zero-day gap. Anomaly detection builds a model of normal and flags the deviation: a daemon whose system-call pattern drifts, a user logging in at an hour they never use. It can catch the never-seen-before, but its model of normal is a guess — benchmark it on an already-compromised system and the intrusion is learned as normal, and even a clean benchmark yields false alarms. The false-alarm arithmetic is the census’s warning: at a million audit records a day, even a tiny false-alarm rate buries the one real intrusion in a heap of noise, and an administrator buried in alarms learns to ignore them — so a low false-alarm rate is a usability requirement, not a luxury.',
  },
  {
    kind: 'para',
    text: 'The firewall is the perimeter: a computer, appliance, or router between the trusted and the untrusted, limiting access by source and destination address, by port, and by direction, and logging every connection it passes. Its best-known topology is the DMZ — the demilitarized zone, a semitrusted band between the Internet and the company machines, where the public servers live. The connections flow Internet → DMZ and company → Internet, but never DMZ → company — so a broken web server still cannot reach the payroll database, and the database server sits behind a wall even its own public face cannot cross. The firewall’s honesty is what it cannot do: it stops nothing that tunnels inside an allowed protocol — the smash that rides an allowed HTTP connection through the open port — it is as vulnerable to flooding as anything else on the wire, and its classic blind spot is spoofing, the packet wearing a trusted address that the rule trusts.',
  },
  {
    kind: 'para',
    text: 'System hardening is the quietest defense and the cheapest: patch, and remove doors. Every unpatched bug is a public fact — the vendor’s advisory names the hole, and the attacker reads advisories too — and every enabled service is a surface where a bug can answer. Hardening is the practice of applying patches promptly and disabling every service the machine does not need, keeping the system secure by default true after installation: least services, least privilege, least doors. It is 9.1’s conscience again, worn at the machine-room scale — the minimum rights, for the minimum time, on every machine on the floor.',
  },
  {
    kind: 'table',
    caption: 'The defense census — the checklist every OS runs.',
    head: ['the defense', 'the mechanism', 'the census line'],
    rows: [
      ['Virus protection', 'the signature + the heuristic', 'scan for known patterns; watch behavior for the unknown'],
      ['Auditing and logging', 'the record of events', 'authentication and authorization failures tell the story — if anyone reads it'],
      ['Intrusion detection', 'signature vs anomaly', 'known-bad patterns vs a model of normal — the zero-day gap is the boundary'],
      ['The firewall', 'the perimeter and the DMZ', 'Internet → DMZ allowed; DMZ → company refused; nothing tunneled is free'],
      ['System hardening', 'patches, least services', 'every disabled service is a surface removed — secure by default, kept true'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The DMZ is compartmentalization',
    text: '9.1’s protection chapter met compartmentalization as a principle — subvert one component and another fence still holds — and the DMZ is its network face: the public server is expected to be broken some day, so it lives in the band where breaking it buys nothing. The same principle returns one level up in 9.3, where the fence becomes the virtual machine — and the deployment story hands onward to the Cloud Computing shelf, the book’s declared doorstep.',
  },
  { kind: 'heading', text: 'Close: The Checklist Every System Runs' },
  {
    kind: 'para',
    text: 'Read the lesson back as a checklist, because that is what it is. Name the violation — read, modify, destroy, use, or block — and you know what the attacker is after. Name the program threat — trojan, trap door, login spoofer, overflow, virus, worm — and you know how it arrives. Price the smash: 64-byte buffer, saved FP at 64–71, return address at 72, an 80-byte input is 16 bytes of overflow, the smash span is 80, and a 64-bit canary prices the blind guess at $2^{64}$ = 18,446,744,073,709,551,616. Price the salt: 65,536 variants per password, and a 10,000-word dictionary against 3 stored hashes costs 10,000 trials unsalted and 1,966,080,000 salted — a 196,608× multiplier. Walk the stack: required keeps counting, requisite stops the count, and the four-module walk ends DENY with all four modules executed. Then run the defense census, in depth, and read the logs.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE and UGC NET lines keep this whole ground alive, and this seat serves the named syllabus line nearly word for word — security: program threats, system and network threats, cryptography, user authentication. Program threats are the census of this lesson’s second section; the system and network threats are the worm, the scan, and the flood; cryptography is the declared census of the fifth section; user authentication is the salt engine, the two account files, and the PAM walk. Lesson 9.1 carried the earlier half of the same line — protection and the access matrix — and the virtual-machines line is 9.3’s, where the fence becomes the machine. A chapter that can price an attack to the byte and a defense to the guess is ready for both halves of its examination.',
  },
  {
    kind: 'formula',
    name: 'The canary guess space',
    latex: '2^{64} = 18\\,446\\,744\\,073\\,709\\,551\\,616',
    note: 'the blind-guess space of a 64-bit stack canary — one random value standing between the smash and the return address.',
  },
  {
    kind: 'formula',
    name: 'The smash span',
    latex: '80 - 64 = 16 = 8 + 8',
    note: 'the 80-byte input against the 64-byte buffer: 16 bytes of overflow — the saved frame pointer and the return address, 8 bytes each.',
  },
  {
    kind: 'formula',
    name: 'The salt multiplier',
    latex: '10{,}000 \\times 3 \\times 65{,}536 = 1\\,966\\,080{,}000',
    note: 'the salted dictionary price against 3 stored hashes — 196,608 times the unsalted 10,000-trial sweep (3 × 65,536 = 196,608).',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'An intruder plants a small daemon on the office billing machine, and from that night the machine quietly serves files to strangers while the office pays the electricity. Under the five-violation census, what exactly happened?',
        options: [
          'A breach of confidentiality — the machine’s data was read without authorization.',
          'A breach of integrity — the machine’s data was modified without authorization.',
          'A theft of service — the machine’s resources are used without authorization, and the owner pays.',
          'A breach of availability — the machine’s data was destroyed without authorization.',
          'A denial of service — the strangers blocked the office’s legitimate use of the machine.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census line: theft of service is unauthorized USE of resources — the daemon consumes the machine’s compute, storage, and bandwidth for strangers, and the bill lands on the owner. Option 0 fails because nothing was read out: the violation is not disclosure but consumption — reading data would be confidentiality’s breach. Option 1 fails because nothing was modified: the books are intact. Option 3 fails because nothing was destroyed: availability’s breach is unauthorized DESTRUCTION of data, and every record still sits on the disk. Option 4 fails on direction: denial of service BLOCKS legitimate use, and here the machine still serves its owners perfectly — it merely serves strangers too.',
      },
      {
        q: 'A function’s frame holds a 64-byte buffer, the saved frame pointer 8 bytes above it, and the saved return address 8 bytes above that. An attacker feeds an 80-byte input through an unbounded copy. What does the smash arithmetic say?',
        options: [
          'The return address sits at offset 64, and the 16-byte overflow runs 8 bytes past the end of the frame.',
          'The saved frame pointer absorbs the whole 16-byte overflow, and the return address survives untouched.',
          'The return address sits at offset 72, and the overflow covers only the return address itself.',
          'The return address sits at offset 80 — the byte past the frame’s top — so the overflow never reaches it.',
          'The return address sits at offset 72, and the 16-byte overflow covers exactly the saved frame pointer and the return address — the smash span is 80.',
        ],
        answer: 4,
        explain:
          'Option 4 is the pinned arithmetic: 80 bytes of input against a 64-byte buffer overflow by 80 − 64 = 16, and those 16 bytes land on exactly two slots — the saved frame pointer at offsets 64–71 and the saved return address at 72–79 — so the smash span is 80. Option 0 misplaces the address: offset 64 is the saved frame pointer’s home; the return address begins 8 bytes higher, at 72, and the overflow stops exactly at the frame’s top rather than past it. Option 1 forgets the second slot: 8 of the 16 bytes cover the frame pointer, but the other 8 climb onto the return address — that is the whole point of the smash. Option 2 keeps the offset but loses the coverage: the overflow is 16 bytes wide, not 8 — it takes both slots. Option 3 pushes the return address one slot too high: offset 80 is the first byte PAST the return address — the boundary where the smash stops.',
      },
      {
        q: 'A cracker owns a 10,000-word dictionary and a stolen file of 3 password hashes, each hashed with a random 16-bit salt. What are the unsalted and salted prices of covering all three accounts?',
        options: [
          '10,000 trials unsalted and 30,000 trials salted — the salt merely triples the work.',
          '10,000 trials unsalted and 65,536 trials salted — the salt adds one password’s worth of variants.',
          '30,000 trials unsalted and 1,966,080,000 trials salted — the unsalted sweep must repeat once per account.',
          '10,000 trials unsalted and 1,966,080,000 trials salted — 10,000 words × 3 hashes × 65,536 salts.',
          '10,000 trials unsalted and 196,608 trials salted — the multiplier applies once, not per account.',
        ],
        answer: 3,
        explain:
          'Option 3 is the pinned ledger. Unsalted, identical passwords hash identically, so one sweep of the 10,000-word dictionary answers every stored copy of every dictionary word — 10,000 trials, once, for the whole file. Salted, each account’s hash sits under its own random salt drawn from 65,536 variants, so covering all three accounts costs 10,000 × 3 × 65,536 = 1,966,080,000 trials. Option 0 sells the salt catastrophically short: tripling to 30,000 ignores the 65,536-wide salt space entirely. Option 1 prices one salt for one password, forgetting both the dictionary width and the other two accounts. Option 2 double-charges the wrong side: the unsalted sweep needs no repetition — that is exactly its weakness, one pass covers every account. Option 4 mistakes the multiplier for the total: 196,608 (= 3 × 65,536) is how many TIMES the attack multiplies, not the trial count.',
      },
      {
        q: 'A login stack reads pam_securetty(required, pass) → pam_unix(required, pass) → pam_tally(required, pass) → pam_nologin(requisite, fail). What is PAM’s walk, and what verdict does login receive?',
        options: [
          'The requisite stops everything at once, so pam_securetty, pam_unix and pam_tally never run; verdict DENY.',
          'All four modules execute; the three required modules accumulate their pass verdicts; the requisite failure aborts the login; verdict DENY.',
          'The three required passes outweigh the one requisite failure by majority; verdict ALLOW.',
          'The requisite demotes itself to a warning when every required module has passed; verdict ALLOW.',
          'The stack short-circuits at the first required pass — one pass is sufficient; verdict ALLOW without running the rest.',
        ],
        answer: 1,
        explain:
          'Option 1 is the control census at work. Required keeps counting — a required module’s verdict is recorded and the walk continues regardless — so the first three modules run, pass, and accumulate. The requisite is what stops the count: pam_nologin fails, and a requisite failure aborts immediately — but the requisite sits LAST, so by then all four modules have executed; the verdict is DENY. Option 0 invents a skip: the requisite aborts what comes AFTER it, and nothing comes after — the three required modules have already run. Option 2 treats the stack as a vote: passes do not outweigh a requisite failure; accumulation is a ledger, not a majority. Option 3 invents a demotion: requisite means requisite — there is no downgrade to a warning. Option 4 confuses required with sufficient: sufficient is the success-stops-the-stack flag, and no module in this stack carries it.',
      },
      {
        q: 'Auditing the account files of a Linux box, you find a login whose second field in /etc/passwd is x. What does the mark mean, and where is the real secret?',
        options: [
          'The hash lives in /etc/shadow, which is root-readable only — the standard, healthy arrangement.',
          'The login is disabled outright — the asterisk convention wearing a disguise.',
          'No password is required to log in — the red-flag blank wearing a disguise.',
          'The clear password itself is stored in the second field of /etc/passwd, lightly encoded.',
          'The account’s password has expired and the login is frozen until an administrator resets it.',
        ],
        answer: 0,
        explain:
          'Option 0 reads the convention honestly: x in field 2 of /etc/passwd means the hash is not here — it lives in the corresponding entry of /etc/shadow, the file only root can read. Option 1 confuses the marks: the disabled convention is the asterisk * — x is the healthy pointer, not a lock. Option 2 confuses the marks the other way: the no-password red flag is a BLANK second field (two colons in a row), which must never survive an audit. Option 3 is backwards on two counts: field 2 never holds a clear password, and no field anywhere stores the password itself — the stored value is a salted hash, which cannot be inverted. Option 4 invents expiry: aging lives in shadow’s later fields — lastchg, min, max, warn, inactive, expire — and x says nothing about any of them.',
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
            q: 'Classify the five night-shift incidents at a small mail host under the five-violation census: (a) a stranger copies the client list; (b) a rival edits the price table; (c) a vandal wipes the spool; (d) a squatter runs a file den from the host; (e) a flood of requests stalls the queue for everyone.',
            solution: [
              'Take the census in hand — five rows, five verbs: confidentiality READ, integrity MODIFY, availability DESTROY, service USE, denial of service BLOCK.',
              'So, incident (a): the client list was copied without authorization — unauthorized reading, a breach of confidentiality.',
              'Now, incident (b): the price table was edited — unauthorized modification, a breach of integrity.',
              'So, incident (c): the spool was wiped — unauthorized destruction, a breach of availability.',
              'Check incident (d): the squatter consumes the machine’s storage and cycles for strangers — unauthorized use, theft of service.',
              'Hence incident (e): the flood keeps legitimate users out of the queue — denial of service, the blocking of legitimate use.',
            ],
            answer: '(a) breach of confidentiality · (b) breach of integrity · (c) breach of availability · (d) theft of service · (e) denial of service.',
          },
          {
            q: 'Price the smash: a 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that, and an 80-byte input through an unbounded copy. What overflows, by how much, and what does the canary cost the attacker?',
            solution: [
              'Take the geometry: the buffer owns offsets 0–63; the saved frame pointer owns the next 8 bytes, offsets 64–71; the saved return address owns the next 8, offsets 72–79.',
              'So, the input is 80 bytes against 64 legal bytes: 80 − 64 = 16 bytes of overflow.',
              'Now, match the 16 bytes to the frame: 8 bytes land on the saved frame pointer and 8 land on the saved return address — the smash span is 80, the whole of the two control slots.',
              'Check the prize: overwriting the return address means the function returns to an address the attacker chose — control of the program counter, running with the privileges of the smashed process.',
              'Hence the canary’s price: a 64-bit random value checked on return must be guessed blind, and the blind space is $2^{64}$ = 18,446,744,073,709,551,616 — guess wrong and the process dies before the return is taken.',
            ],
            answer: '16 bytes of overflow = the saved frame pointer + the return address; the smash span is 80; a 64-bit canary demands $2^{64}$ = 18,446,744,073,709,551,616 blind guesses.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Work the salt ledger: two accounts share one password, and each hash was salted with an independent 16-bit salt. A cracker with a 10,000-word dictionary wants every account in a stolen file of 3 hashes. Price the unsalted sweep, the salted cover, and the multiplier.',
            solution: [
              'Take the salt space: a 16-bit salt has $2^{16}$ = 65,536 possible values, so the same password hashes differently under each of the 65,536 variants.',
              'So, the unsalted sweep: identical passwords hash identically, so one pass of the dictionary — 10,000 trials — matches every stored copy of every dictionary word in the file.',
              'Now, the salted cover: to be sure of all three accounts regardless of which salt each drew, the cracker must hash every word under every salt for every target: 10,000 × 3 × 65,536 = 1,966,080,000 trials.',
              'Check the multiplier: 1,966,080,000 ÷ 10,000 = 196,608 = 3 × 65,536 — the salt multiplies the attack by 196,608, not by any small number.',
              'Hence the design honesty: the salt is stored in the clear beside the hash — its job is not secrecy but difference, and difference is what destroys the one-cheap-sweep economics.',
            ],
            answer: 'unsalted 10,000 trials; salted 1,966,080,000 trials; the multiplier is 196,608 = 3 × 65,536.',
          },
          {
            q: 'Walk the login stack: pam_securetty (required), pam_unix (required), pam_tally (required), pam_nologin (requisite). The first three pass and the fourth fails. Which modules execute, what does each control flag do with its verdict, and what does login receive?',
            solution: [
              'Take the stack in order: pam_securetty first, then pam_unix, then pam_tally, then pam_nologin — the walk is top to bottom, one module per line.',
              'So, module one: pam_securetty is required and passes — required keeps counting, so the pass is recorded and the walk continues to pam_unix.',
              'Now, modules two and three: pam_unix and pam_tally are also required — their passes accumulate the same way; nothing in the census of required stops a walk, pass or fail.',
              'Check module four: pam_nologin is requisite and fails — requisite stops the count: the failure aborts immediately; and since the requisite is last, all four modules have by now executed.',
              'Hence the verdict: three accumulated passes cannot rescue a requisite failure — PAM returns DENY, and login refuses the session.',
            ],
            answer: 'all four modules execute; the three required passes accumulate; the requisite failure aborts the login — PAM returns DENY.',
            figures: [
              {
                caption: 'The four-module stack drawn for this exact walk: pam_securetty, pam_unix and pam_tally passing under the required flag — each verdict recorded, the count continuing — and pam_nologin failing under the requisite flag that stops the count. The right-hand panels ledger the census: required keeps counting, requisite stops the count, and the walk ends DENY because the three accumulated passes cannot rescue the requisite failure.',
                svg: os92PamStackSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The account audit. (a) List the seven fields of /etc/passwd and the nine of /etc/shadow, in order. (b) The auditor finds x, *, and blank in three second fields of /etc/passwd — give each mark its verdict. (c) Why must passwd, chfn and chsh run setuid root, and why does that not hand users the keys?',
            solution: [
              'Take the passwd census first: seven fields, colon by colon — name, password, uid, gid, gecos, home, shell.',
              'So, the shadow census: nine fields — login, hash, lastchg, min, max, warn, inactive, expire, flag — the hash and the aging clock live there, root-readable only.',
              'Now, the three marks: x is the healthy pointer — the hash lives in shadow; * is the lock — the login is disabled, and no password will ever match; blank is the red flag — NO password is required, and it must be fixed on sight.',
              'Check the setuid question: only root can write passwd and shadow, yet ordinary users must change their own passwords, shells, and real names — so passwd, chfn and chsh are setuid root, running with root’s effective identity for one narrow job.',
              'Hence the discipline: passwd demands the old password first and edits one entry, one field — the narrowness is the safety argument, and it is why every setuid binary on a system is an audit item.',
            ],
            answer: 'seven: name, password, uid, gid, gecos, home, shell; nine: login, hash, lastchg, min, max, warn, inactive, expire, flag; x → hash in shadow, * → login disabled, blank → no password (fix it); the tools run as root only for their one narrow edit.',
          },
          {
            q: 'The administrator re-cuts the login stack, moving pam_nologin (requisite) from the last line to the FIRST line, with pam_securetty, pam_unix and pam_tally (all required) after it. The requisite still fails. What changes in the walk, what does each module still contribute, and what is the verdict?',
            solution: [
              'Take the new order: pam_nologin (requisite) now leads; pam_securetty, pam_unix and pam_tally (required) follow it.',
              'So, line one: the requisite fails — and a requisite failure stops the count immediately, so the walk aborts at line one.',
              'Now, the consequence for the rest: pam_securetty, pam_unix and pam_tally never execute at all — in the original stack they ran because the requisite came last; order, not kindness, protected them.',
              'Check the verdict: it is still DENY — but the observable difference is the walk’s length: four modules ran before, one runs now.',
              'Hence the design lesson: required is the flag for verdicts you want recorded whatever happens; requisite is the flag for gates you want enforced before anything else runs — the maintenance lock belongs at the door, not in the coat room.',
            ],
            answer: 'the requisite now aborts at line one; the three required modules never run; the verdict is still DENY.',
            figures: [
              {
                caption: 'The stack with its census panels: in the original order all four modules execute and the requisite aborts only at the last line — the three required passes accumulate first. This solution’s reorder puts the requisite failure at the head, so the count stops before pam_securetty, pam_unix and pam_tally ever run — the same DENY, reached one module earlier.',
                svg: os92PamStackSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
