import type { Block } from '../../../src/data/library/types'

// ==================== seat 9.2, part b — The Security Mechanism Census ====================
// Figure builders: THE SALT LEDGER (same password, two hashes; the trial economics) + THE TWO ACCOUNT FILES (passwd 7 fields, shadow 9 fields) — both used in this part.

function os92SaltSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 436" role="img" aria-label="The salt ledger: two accounts, asha and biru, both with the password turtle — but salt 1 and salt 2, so two different stored hashes. A band states that a 16-bit salt gives 65,536 variants per password. The trial ledger prices the dictionary attack: unsalted, 10,000 trials; salted, 1,966,080,000 trials — 10,000 words × 3 hashes × 65,536 salts; the multiplier 196,608 = 3 × 65,536. The bottom band notes the salt is stored in the clear beside the hash — its job is difference, not secrecy." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE SALT LEDGER — SAME PASSWORD, TWO HASHES</text>

  <rect x="40" y="44" width="330" height="110" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="60" y="70" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>asha — the first account</text>
  <text x="60" y="92" font-size="10.5" fill="#65a30d" ${F}>password: turtle · salt 1</text>
  <text x="60" y="114" font-size="10.5" fill="#0f766e" ${F}>stored hash: H(turtle, salt 1)</text>

  <rect x="390" y="44" width="330" height="110" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="410" y="70" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>biru — the second account</text>
  <text x="410" y="92" font-size="10.5" fill="#65a30d" ${F}>password: turtle · salt 2</text>
  <text x="410" y="114" font-size="10.5" fill="#0f766e" ${F}>stored hash: H(turtle, salt 2)</text>

  <text x="380" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>same password — two salts — two different stored hashes</text>

  <rect x="28" y="192" width="704" height="54" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THE 16-BIT SALT = 65,536 VARIANTS PER PASSWORD</text>
  <text x="380" y="234" text-anchor="middle" font-size="10" fill="#166534" ${F}>the salt is stored in the clear beside the hash — its job is not secrecy but difference</text>

  <rect x="28" y="262" width="220" height="100" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="138" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e" ${F}>THE UNSALTED PRICE</text>
  <text x="138" y="312" text-anchor="middle" font-size="16" font-weight="700" fill="#166534" ${F}>10,000</text>
  <text x="138" y="332" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>trials — one sweep answers</text>
  <text x="138" y="346" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>every stored copy</text>

  <rect x="270" y="262" width="220" height="100" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e" ${F}>THE SALTED PRICE</text>
  <text x="380" y="312" text-anchor="middle" font-size="14" font-weight="700" fill="#166534" ${F}>1,966,080,000</text>
  <text x="380" y="332" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>trials — 10,000 words × 3 hashes</text>
  <text x="380" y="346" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>× 65,536 salts each</text>

  <rect x="512" y="262" width="220" height="100" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="622" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e" ${F}>THE MULTIPLIER</text>
  <text x="622" y="312" text-anchor="middle" font-size="16" font-weight="700" fill="#ea580c" ${F}>196,608×</text>
  <text x="622" y="332" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>3 × 65,536 — the salt turns</text>
  <text x="622" y="346" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>one sweep into a campaign</text>

  <rect x="28" y="374" width="704" height="50" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="394" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>WHY THE SALT IS STORED IN THE CLEAR</text>
  <text x="380" y="414" text-anchor="middle" font-size="10" fill="#166534" ${F}>the attacker must hash the whole dictionary per account, per salt, every time — the cheap precomputed table dies</text>
</svg>`
}

function os92ShadowSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const passwdFields = ['name', 'password', 'uid', 'gid', 'gecos', 'home', 'shell']
  const passwdChips = passwdFields
    .map((name, i) => {
      const x = 28 + i * 101
      const hot = i === 1
      return `<rect x="${x}" y="64" width="95" height="54" rx="6" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="1.3"/>
  <text x="${x + 47}" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 47}" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  const shadowFields = ['login', 'hash', 'lastchg', 'min', 'max', 'warn', 'inactive', 'expire', 'flag']
  const shadowChips = shadowFields
    .map((name, i) => {
      const x = 28 + i * 78
      const hot = i === 1
      return `<rect x="${x}" y="162" width="73" height="54" rx="6" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="1.3"/>
  <text x="${x + 36}" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 36}" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 404" role="img" aria-label="The two account files: /etc/passwd with seven fields — name, password, uid, gid, gecos, home, shell — the password field highlighted as the pointer field; and /etc/shadow with nine fields — login, hash, lastchg, min, max, warn, inactive, expire, flag — the hash field highlighted. The conventions band reads the second passwd field: x means the hash lives in shadow, the asterisk means the login is disabled, and blank means no password is required — the red flag. The bottom band: shadow is root-readable only, and passwd, chfn, chsh run setuid root." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE TWO ACCOUNT FILES — SEVEN FIELDS, NINE FIELDS</text>

  <text x="380" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${F}>/etc/passwd — SEVEN fields · one line per user · world-readable</text>
  ${passwdChips}

  <text x="380" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${F}>/etc/shadow — NINE fields · root-readable only</text>
  ${shadowChips}

  <rect x="28" y="234" width="704" height="92" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>THE FIELD-2 CONVENTIONS — READ THE SECOND FIELD LIKE A LIGHT</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>x → the hash lives in /etc/shadow — the standard, healthy mark</text>
  <text x="380" y="296" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>* → the login is disabled — no password will ever match it</text>
  <text x="380" y="314" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${F}>blank → NO password required — the red flag: never leave one</text>

  <rect x="28" y="338" width="704" height="54" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="380" y="360" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>WHO MAY WRITE</text>
  <text x="380" y="380" text-anchor="middle" font-size="10" fill="#166534" ${F}>the shadow file is root-readable only — passwd, chfn, chsh run setuid root to edit one entry, one field</text>
</svg>`
}

export const blocks92b: Block[] = [
  { kind: 'heading', text: 'The System and Network Threats' },
  {
    kind: 'para',
    text: 'Program threats compound the moment the machine is networked — worldwide connectivity means worldwide attack surface, and the exposure arithmetic is brutal: the more services a system has enabled and the more functions it allows, the more likely it is that one of them carries a bug worth exploiting. That is why modern systems strive to be secure by default: services arrive switched off at installation and are switched on deliberately, one by one, because every enabled service is a door and every door is an obligation. And an intruder who compromises one humble machine has not necessarily won much — unless the machine’s value is its bandwidth: a captured desktop becomes a launchpad for attacks on others, a relay for spam, or a soldier in someone else’s flood. These zombie machines — serving their owners by day and their captors by night, without the owners’ knowledge — are why the inconsequential box on the desk is a security problem too, and why securing every machine, not just the valuable ones, is the standing rule.',
  },
  {
    kind: 'para',
    text: 'The worm is the network threat par excellence, and one witness is pinned for this lesson: the Morris Internet worm — the first, and it used the finger daemon. A daemon is a service that answers the network; finger answered requests for user information, and the worm reached in through it. Two facts give the worm its permanent place in the census. First, self-propagation: no human courier, no clicked attachment — the worm copies itself from machine to machine while everyone sleeps, which is the exact line that separates it from the virus. Second, the accident: the worm spread faster than its author intended, and the sheer load of its copying denied service to the machines it infected — a reminder that denial of service can arrive as a side effect rather than a purpose. Ever since, the perimeter’s reflex has been to refuse what the worm rode: the finger service is exactly what a sane firewall does not pass.',
  },
  {
    kind: 'para',
    text: 'Port scanning is the systematic knock. It is not itself an attack — it is reconnaissance, the burglar walking the street and noting which windows open. The scanner attempts a connection to a specific port or a range of ports and reads the answers: which doors are open, which software answers behind them, which operating system runs the house — the fingerprinting step, where many servers make it easier by announcing their versions in protocol headers. The same tool in a defender’s hand is a vulnerability assessment — finding the services that should not be running at all — and that dual use is the honest dilemma of the whole security toolkit: everything that can find a hole can also aim at one. Detection is the counter on the other side of the door: a scan is a burst of unusual knocks, and unusual is exactly what anomaly-based intrusion detection — met later in this lesson — is built to notice.',
  },
  {
    kind: 'para',
    text: 'The denial-of-service census closes the network section with the purest economics in the chapter. A DoS attack is not after secrets and not after service: its goal is disruption, and its arithmetic is asymmetry — the attacker spends less than the defender loses. A flood of cheap requests can cost the sender pocket change while the target loses a day of business; the distributed variant, launched from many zombies at once toward one name, multiplies the asymmetry and is sometimes brazenly attached to a blackmail note. Prevention is nearly impossible for the same reason the attack is easy: the flood uses the same mechanisms as normal operation — the requests are well-formed, just many — so nothing at the protocol level distinguishes the attack from a very good day. Even the diagnosis is a census question: is the slowdown an attack or a flash crowd from a successful campaign? The defense, when prevention fails, is detection and response — upstream filtering, added resources — and that is why availability, the quietest of the five violations, has the loudest economics.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The Morris Internet worm — the named witness',
    text: 'The census keeps three facts, and all three are pinned: it was the first Internet worm; it used the finger daemon as one of its ways in; and its uncontrolled spread turned it into a de facto denial of service on the machines it infected. The lesson the industry kept is the worm’s whole definition — self-propagating code plus a network equals overnight infection — and it is why the virus–worm distinction and the firewall’s default refusal share a syllabus line.',
  },
  { kind: 'heading', text: 'Cryptography as a Tool: The Census, and the Cross-Reference' },
  {
    kind: 'para',
    text: 'On an isolated machine, the operating system can trust its own channels — it controls every wire in the box. On a network, bits arrive from the wire with no reliable statement of who sent them, and they leave toward listeners nobody can count. Cryptography is the discipline that eliminates the need to trust the network: with keys, a recipient can verify that a message came from a machine possessing a certain key, and a sender can encode a message so that only the machine with the right key can read it. But this seat does not own the theory — a declaration, not an apology: the Cybersecurity book on the same shelf owns cryptography proper, the algorithms and their proofs. This lesson owns the manager’s census — what the shapes are, what they cost, and what an operating system uses them for.',
  },
  {
    kind: 'para',
    text: 'The first shape is symmetric encryption: one shared key does both jobs, encrypting and decrypting. It is fast — fast enough for bulk data, files, whole disks — and it carries the census’s famous weakness: the key-distribution problem. Both sides must hold the same secret, and delivering a secret across a wire that may be watched is the very problem the key was meant to solve. Out-of-band delivery — a paper document, a whispered arrangement — works once but does not scale: a user wanting private conversations with many others would need one key per partner, and a fresh batch whenever any of them rotates.',
  },
  {
    kind: 'para',
    text: 'The second shape is asymmetric encryption — the public/private pair. Either key undoes what the other does; the owner publishes one and guards the other. Anyone can encrypt a message to the owner with the public key, and only the owner can read it — and a message transformed with the private key can be verified by anyone holding the public one, which is authentication, proof of origin. The costs are honest: asymmetric computation is far more expensive than symmetric, so it is not used for bulk traffic. It is used for exactly the two jobs the manager cares about — authentication and key distribution — typically to shake hands, prove who is who, and hand over a fresh symmetric session key, which then carries the actual conversation at symmetric speed.',
  },
  {
    kind: 'para',
    text: 'The one-time pad is the census’s perfect-but-impractical end, and it closes the list precisely because it is the boundary: a key as long as the message, truly random, used exactly once — unbreakable in principle, unmanageable in practice. Naming it is enough here; the Cybersecurity book prices its perfection and its impracticality properly. One more tool belongs in this census because the rest of the lesson leans on it: the hash function — easy to compute, hard to invert, and collision-resistant in the honest case: the same input always yields the same digest, and the digest does not give the input back. Hashing is how a system stores passwords without storing passwords — and the salt section below is what makes that storage honest.',
  },
  {
    kind: 'para',
    text: 'So what does the manager use cryptography for? Authentication — proving who sent a message — and key distribution — getting fresh secrets across the wire. Add the confidentiality of stored and moving data, the integrity check of the digest, and the weapon worn the other way: ransomware, which encrypts a victim’s data and auctions the key back. The exam census line is short enough to carry in one breath: symmetric = one shared key, fast, the distribution problem; asymmetric = the public/private pair, authentication and key distribution; one-time pad = perfect, impractical.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The cross-reference, declared',
    text: 'This book is a shelf, and the shelf divides labor. The Cybersecurity book owns cryptographic theory — the ciphers, the proofs, the protocol dances. This seat owns the census you just read: the three shapes, the two uses, and the manager’s judgment of when each earns its cost. If a question asks how a cipher works inside, it belongs to the other book; if it asks which shape solves key distribution, it belongs to this one — and the answer is the pair, not the shared key.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'symmetric encryption', def: 'one shared key encrypts and decrypts — fast, but both sides must hold the same secret, which must first be delivered.' },
      { term: 'asymmetric encryption', def: 'a public and a private key — either undoes what the other does; publish one, guard the other.' },
      { term: 'key distribution', def: 'the problem of getting the right keys to the right parties over a wire an attacker may watch.' },
      { term: 'one-time pad', def: 'the perfect-but-impractical end — a key as long as the message, used once and never again.' },
      { term: 'hash function', def: 'easy to compute, hard to invert — the same input always yields the same digest, and the digest does not give the input back.' },
      { term: 'salt', def: 'a random per-account value mixed into a password hash — not secret, just different — so identical passwords never hash identically.' },
    ],
  },
  { kind: 'heading', text: 'User Authentication and the Salt: The Second Engine' },
  {
    kind: 'para',
    text: 'Everything in the protection system depends on being able to say who is running: 9.1’s domains bind rights to identities, and ch.2’s uid rides in every process. User authentication is the gate that decides, and it rests on one of three things, or a stack of them: something the user has (a key, a card), something the user knows (a name and a password), or something the user is (a fingerprint, a face, a voice). Passwords are the classic because they are easy to understand and easy to use — and their census of failures is equally classic: guessed (from knowledge of the person, brute-force enumeration, or a dictionary sweep), exposed (shoulder surfing, network sniffing, the note under the keyboard), and transferred (an authorized user sharing what should never be shared — the rule against shared accounts exists because a shared identity can be blamed on nobody).',
  },
  {
    kind: 'para',
    text: 'The one-time password answers interception: the system issues a challenge, the user answers with a value computed from the challenge and a shared secret, and the answer is worthless the second time — an intercepted authenticator expires with the moment. Two-factor authentication stacks the bases: something you have plus something you know — a token that displays the right code only if the PIN was right. Biometrics authenticates by attribute, and its census line is a trade with no good corner: tune the reader to almost never reject the true owner, and it admits an impostor now and then — the false positive; tune it to almost never admit an impostor, and it locks out the true owner — the false negative. The trade cannot be removed, only positioned, and that sentence is the examination answer.',
  },
  {
    kind: 'para',
    text: 'Now the storage problem, and the second engine. A system must verify a password at every login, yet must not store the password itself — so it stores a hash, and at each login it hashes what the user typed and compares. Hashing alone, though, has a hole the census must price: the same password always hashes to the same value. An attacker who steals the password file does not need to invert anything — the attacker runs the dictionary FORWARD: hash every candidate word, compare against the file, and every account whose password is a dictionary word falls in one sweep. Worse, the precomputed table works forever: hash the 10,000 common words once, and every password file ever stolen afterward matches against it for free, because nothing about the target is baked into the table.',
  },
  {
    kind: 'para',
    text: 'The salt is the fix, and it is beautifully cheap: mix a random per-account value into the hash. The salt is not secret — it is stored in the clear beside the hash — its job is difference. A 16-bit salt gives 65,536 variants per password: two users who chose the same password get two different stored hashes, because each hash was computed under its own salt. The precomputed table dies with that one difference — to cover a salted account, the attacker must hash the dictionary under that account’s salt; to be sure of covering any salt whatever, the attacker must hash each word under every salt. The figure draws the ledger; the derivation prices it; the illustration says it in one breath.',
  },
  {
    kind: 'figure',
    caption: 'The salt ledger. Two accounts, asha and biru, share the password turtle — but each hash was computed under its own salt, so the stored hashes differ: same password, two hashes. The band prices the salt space: 16 bits = 65,536 variants per password. The trial ledger prices the dictionary attack against 3 stored hashes: 10,000 trials unsalted, 1,966,080,000 trials salted (10,000 words × 3 hashes × 65,536 salts), and the multiplier 196,608 = 3 × 65,536.',
    svg: os92SaltSvg(),
  },
  {
    kind: 'derivation',
    title: 'The salt multiplier, priced',
    statement: 'A 10,000-word dictionary runs against a stolen file of 3 password hashes. Price the attack unsalted, then with a random 16-bit salt per account.',
    steps: [
      { label: 'the salt space', formula: '2^{16} = 65{,}536', explanation: 'a 16-bit salt has 65,536 possible values — each account’s hash sits under one of them, drawn at random when the password was set.' },
      { label: 'the unsalted sweep', formula: '10{,}000 \\times 1 = 10{,}000', explanation: 'identical passwords hash identically, so one pass of the dictionary matches every stored copy of every dictionary word in the file.' },
      { label: 'the salted cover', formula: '10{,}000 \\times 3 \\times 65{,}536 = 1{,}966{,}080{,}000', explanation: 'to cover all three accounts regardless of which salt each drew: every word, under every salt, for every target.' },
      { label: 'the multiplier', formula: '3 \\times 65{,}536 = 196{,}608', explanation: 'the salt multiplies this attack by 196,608 — the product of the target count and the salt space.' },
    ],
    result: 'unsalted: 10,000 trials · salted: 1,966,080,000 trials — the multiplier is 196,608 = 3 × 65,536.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The salt multiplier.',
    steps: [
      'Take the two facts that make the unsalted sweep cheap: a 10,000-word dictionary, and 3 stored hashes — with no salt, every account with the same password shows the same hash, so one sweep answers all of them: 10,000 trials, once.',
      'So, add the 16-bit salt: each account’s hash was computed under one of 65,536 salts, and a precomputed table that must be ready for any salt has to cover all of them — the sweep now prices word × salt for each target.',
      'Now, multiply honestly: 10,000 words × 65,536 salts = 655,360,000 trials per account, and three accounts makes the whole campaign 10,000 × 3 × 65,536 = 1,966,080,000 trials.',
      'Check the ratio: 1,966,080,000 ÷ 10,000 = 196,608 = 3 × 65,536 — the attack cost multiplied by exactly the product of the target count and the salt space.',
      'Hence the punchline the manager memorizes: salting does not make a hash harder to compute — it makes the cheap precomputed sweep worthless, and 196,608× is the price of buying the sweep back.',
    ],
    answer: 'unsalted 10,000 trials; salted 1,966,080,000 trials; the multiplier is 196,608 = 3 × 65,536.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'one-time password', def: 'a password that survives interception: the system issues a challenge, the user answers with a value computed from it, and the answer is useless a second time.' },
      { term: 'false positive (biometrics)', def: 'the reader accepts the wrong person — the cost of tuning a reader never to reject its owner.' },
      { term: 'false negative (biometrics)', def: 'the reader rejects the right person — the cost of tuning a reader never to admit a stranger.' },
      { term: 'dictionary attack', def: 'hash every candidate word and compare against the stored hashes — the attack that runs the hash function forward instead of trying to invert it.' },
    ],
  },
  { kind: 'heading', text: 'The Linux Practice Craft: /etc/passwd and /etc/shadow' },
  {
    kind: 'para',
    text: 'Chapter 8 walked the /etc census; this section lives in two of its files. The kernel knows numbers — a uid and a gid, carried by every process as ch.2 taught — and usernames live entirely in user space: the file that maps one to the other is /etc/passwd, one line per user, colon-separated, world-readable because everything from ls to the mailer must translate numbers to names. The census is seven fields: name, password, uid, gid, gecos, home, shell. The name is the login; the password field is now a pointer, and its three marks get their own table below; uid and gid are the numbers the kernel actually bills; gecos is the free-text real name — the office directory, commas and all; home is where the user lands; shell is the program that runs when a terminal session starts.',
  },
  {
    kind: 'para',
    text: 'The second file exists because the first is too public. In the oldest systems the hash sat right in passwd — and since passwd must be readable by all, a stolen copy was a dictionary attack on a plate. The fix moved the secrets to /etc/shadow, root-readable only, and left the public mapping where it was. The shadow census is nine fields: login, hash, lastchg, min, max, warn, inactive, expire, flag. The login names the account; the hash holds the salted one-way derivation — never the password, and never recoverable from it; and the remaining seven are the aging clock: lastchg records the days since the password changed, min the days before another change is allowed, max the days after which a change is forced, warn the days of advance notice, inactive the idle days before the login freezes, expire the calendar day the account dies, and flag a reserved slot. The count itself — nine against seven — is a repeat mark.',
  },
  {
    kind: 'para',
    text: 'Field 2 of /etc/passwd is where the two files shake hands, and its three marks deserve to be read like a light. An x means the hash lives in shadow — the standard, healthy arrangement on a configured system. An asterisk means the login is disabled: no typed password will ever match it, which is why the system’s own pseudo-accounts — the daemons that own services but never log in — wear it by design. And a blank field — two colons in a row — means NO password is required to log in: the red flag. It is not a disabled account; it is an open one, and it is exactly the login spoofer’s best friend, because there is nothing to eat and nothing to check.',
  },
  {
    kind: 'para',
    text: 'The craft’s last honesty is setuid. Only root can write passwd and shadow — yet ordinary users must be able to change their own passwords, their shells, and their real names. The resolution is ch.8’s setuid lever, already priced there: passwd, chfn and chsh run setuid root, executing with root’s effective identity for exactly one narrow job — passwd demands the old password first, then edits one entry and one field of it. That narrowness is the whole safety argument, and it is why every setuid binary on a system is an audit item: the lever that lets a user touch root-owned files is one bug away from letting the user BE root, and a subverted setuid program has historically been the fastest escalator on the machine. 9.1’s least-privilege conscience is the standing review — the minimum rights, for the minimum time, and no more.',
  },
  {
    kind: 'figure',
    caption: 'The two account files. /etc/passwd and its seven fields — name, password, uid, gid, gecos, home, shell — with the password field highlighted as the pointer field; /etc/shadow and its nine — login, hash, lastchg, min, max, warn, inactive, expire, flag — with the hash field highlighted. The conventions band reads the second passwd field: x → the hash lives in shadow; * → the login is disabled; blank → no password required, the red flag. The bottom band: shadow is root-readable only, and passwd, chfn, chsh run setuid root.',
    svg: os92ShadowSvg(),
  },
  {
    kind: 'table',
    caption: 'The two account files — the field censuses.',
    head: ['the file', 'the field census', 'the count'],
    rows: [
      ['/etc/passwd', 'name · password · uid · gid · gecos · home · shell', 'seven fields, one line per user, world-readable'],
      ['/etc/shadow', 'login · hash · lastchg · min · max · warn · inactive · expire · flag', 'nine fields, root-readable only'],
    ],
  },
  {
    kind: 'table',
    caption: 'Reading field 2 of /etc/passwd — the three marks.',
    head: ['the mark', 'the meaning', 'the verdict'],
    rows: [
      ['x', 'the hash lives in /etc/shadow', 'the standard, healthy arrangement'],
      ['*', 'the login is disabled — no password will ever match it', 'the pseudo-account convention, safe by design'],
      ['blank', 'no password is required to log in', 'the red flag — fix it on sight'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The blank field is the red flag',
    text: 'Two colons in a row — an empty second field — is not a disabled account; it is an account with NO password. The asterisk disables; the blank invites. Auditing a system includes sweeping every passwd line for the blank, because one passwordless login is a door the login spoofer does not even need to spoof, and the oldest account-hygiene rule on the shelf is the same sentence: never have a user able to log in without a password.',
  },
  {
    kind: 'terms',
    items: [
      { term: '/etc/passwd', def: 'the world-readable mapping of usernames to identities — seven fields: name, password, uid, gid, gecos, home, shell.' },
      { term: '/etc/shadow', def: 'the root-readable-only store of the hashes and the aging clock — nine fields: login, hash, lastchg, min, max, warn, inactive, expire, flag.' },
      { term: 'gecos', def: 'the free-text real-name field of a passwd line — the office directory, commas and all.' },
      { term: 'setuid root', def: 'the setuid bit on an executable: whoever runs it executes with the owner’s identity — the lever that lets passwd, chfn and chsh edit root-owned files for one narrow job.' },
    ],
  },
  {
    kind: 'para',
    text: 'The practice craft now has its files, its marks, and its setuid discipline; what it lacks is the machinery that reads those files at login — the pluggable stack that turns one password check into four questions with four verdicts and one answer. That is the last engine, and it belongs to the final section.',
  },
]
