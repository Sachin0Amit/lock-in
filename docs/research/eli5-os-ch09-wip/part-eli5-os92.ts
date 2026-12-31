import type { Block, Lesson } from '../../src/data/library/types'
export const blocks92a: Block[] = [
  { kind: 'heading', text: 'The War at the Door: the Guard’s Law Meets the Attacker' },
  {
    kind: 'para',
    text: 'Lesson 9.1 built the guard’s law. Protection is the inside job: rules for what the running system may do to its own things. The access matrix is its list of who may touch what. Least privilege is its conscience: take only the rights you need. But all of that rested on one quiet hope — that the users, and the programs they run, play fair. This lesson begins where that hope dies. **Security** is the war outside the door. It guards the system’s things against strangers who read without permission, wreck without permission, or blunder in by accident. And its first honesty is uncomfortable, said plainly: total security cannot be achieved. No lock has ever kept out everybody. What a system can do is make breaches rare rather than routine, and price the attacker’s work high enough to deter almost everyone.',
  },
  {
    kind: 'para',
    text: 'Security violations come in two flavors, and the split matters. Accidental misuse is the easier half. Picture the typo that deletes a quarter of the ledger, or the first programming exercise that spawns subprocesses forever. Protection mechanisms are the core of accident avoidance: the matrix denies what was never granted, so a mistake cannot become a breach. Malicious misuse is the harder half, because the attacker reads the same manual the defender does and hunts the gap between the rules and their enforcement. Defenses stack at four levels — physical, network, operating system, application — and the model is a chain. One weak level can ruin the whole chain. So a system is only as strong as its weakest link. This book’s seat is the operating-system level and the user-facing craft just above it. The human level is called **social engineering** — the convincing phone call, the phishing page — and it is named honestly and left at the door.',
  },
  {
    kind: 'para',
    text: 'Two words keep the census honest, so fix them before the lists begin. A **threat** is the potential for a security violation — the discovered hole, the flaw that could be used, whether or not anyone ever comes for it. An **attack** is the attempt to break security — the exploit in motion, aimed at a threat. The party on the other side goes by three honest names: **intruder**, **hacker**, **attacker**. This lesson is a census in the old sense — a counting of what exists. It runs in one arc: the five ways a system can be violated; the programs that do the violating; this seat’s two own engines of arithmetic, the smash and the salt; the Linux practice craft where the war is fought by file; and the census of defenses a manager actually runs.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'threat', def: 'the potential for a security violation — the discovered hole, the flaw that could be used; it exists whether or not anyone comes for it.' },
      { term: 'attack', def: 'the attempt to break security — the exploit in motion, aimed at a threat.' },
      { term: 'breach of confidentiality', def: 'unauthorized reading of data — the secret leaves the system without permission.' },
      { term: 'breach of integrity', def: 'unauthorized modification of data — the record is changed by a hand with no right to it.' },
      { term: 'breach of availability', def: 'unauthorized destruction of data — the record or the service is wrecked outright.' },
      { term: 'theft of service', def: 'unauthorized use of resources — the machine works for a stranger while the owner pays the bill.' },
      { term: 'denial of service', def: 'the blocking of legitimate use — the door is jammed; the only violation that is sometimes accidental.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The five violations — the security problem’s census panel. Each row names a violation, its honest one-liner, and its unauthorized act in one verb: confidentiality is READ, integrity is MODIFY, availability is DESTROY, theft of service is USE, denial of service is BLOCK. The lower bands fix the words: threat is the potential, attack is the attempt, and intruder, hacker, attacker are three names for one party.',
    svg: os92ViolationsSvg(),
  },
  {
    kind: 'table',
    caption: 'The five violations — the census with its verbs.',
    head: ['the violation', 'the unauthorized act', 'the honest one-liner'],
    rows: [
      ['Breach of confidentiality', 'reading', 'the secret leaves — captured data turns directly into money for the intruder and embarrassment for the institution'],
      ['Breach of integrity', 'modification', 'the record is rewritten — liability can be passed to an innocent party, or the source of a trusted program quietly edited'],
      ['Breach of availability', 'destruction', 'the record dies — data wiped, the archive ruined, often for havoc and bragging rights rather than gain'],
      ['Theft of service', 'use', 'the machine works for a stranger — a daemon installed to serve files, compute, or relay spam, all on the owner’s budget'],
      ['Denial of service', 'blocking legitimate use', 'the door is jammed — legitimate users are kept out, and the flood is sometimes an accident rather than a purpose'],
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The security problem, stated',
    text: 'A system is secure if its resources are used and accessed as intended under all circumstances. In five-year-old words: the house is safe when every toy is used only the way its owner meant it to be used — and only by the people the owner let in. Since that ideal cannot be fully reached, security work is the craft of making violations rare, expensive, and visible: rare through least privilege, expensive through arithmetic like the canary and the salt, visible through logging and intrusion detection. The five-row census above is the threat model every operating system carries in its head.',
  },
  {
    kind: 'para',
    text: 'Read the census line by line, because each row prices a different kind of lawbreaker. Confidentiality breaches are typically the intruder’s goal — captured secrets turn straight into money. Integrity breaches pass blame to an innocent party, or quietly rewrite the source of a trusted program — the most patient crime in the list. Availability breaches are the vandal’s row — havoc and bragging rights rather than gain, and website defacement is their common face. Theft of service is the squatter’s row: an intruder installs a **daemon** — a little service program that answers requests — that turns the machine into a file server for strangers, and the owner pays the electricity. Denial of service is the jammer’s row — and the only one that is sometimes accidental: a flash crowd, or a buggy first program that loops on process creation, can deny service as effectively as a deliberate flood.',
  },
  { kind: 'heading', text: 'The Program-Threat Census' },
  {
    kind: 'para',
    text: 'Why do threats start with programs? Because processes and the kernel are the only workers a computer has. Nothing happens on the machine except by code running somewhere. So the attacker’s common goal is to leave behind a program that breaches security, or to make an honest program misbehave — and even most nonprogram events aim at exactly that. Breaking in once is useful. Leaving behind a back-door daemon that keeps the door open, even if the original exploit is patched, is far more useful. The census that follows counts the classic shapes this takes. And one shape — the buffer overflow — is so arithmetic-rich that it gets its own engine section right after.',
  },
  {
    kind: 'para',
    text: 'Picture a free chess-clock app. It keeps perfect time — and quietly ships your contact list to a server nobody mentioned. A program that does more than it says is a **trojan horse**. The danger is jurisdictional: the program runs with the rights of whoever ran it. So if it is executed in a domain with wide rights — an administrator’s, say — it escalates privileges through no cleverness of its own. Trojans thrive exactly where least privilege is violated: a system that allows by default more than a task needs hands the horse a wider kingdom to loot. That is why 9.1’s conscience — grant the minimum rights the task needs, revoke when done — returns in this chapter as a security control, not just a design taste.',
  },
  {
    kind: 'para',
    text: 'Imagine a builder who leaves a hidden key under the mat — a key nobody was ever told about. Code that watches for a magic user number or a magic password and steps around every guard is a **trap door** — the **back door** — the undocumented shortcut left in by the designer. The bank programmer’s classic rounds half-cents into his own account for years. The nastier variant is the **logic bomb**, a trap door armed by conditions — the code sleeps until the payroll file names a departed employee, then fires. The darkest version patches the compiler itself. Every binary it builds carries the door, while every source file stays clean: a search of the source finds nothing, because the door is not in the source. Detection is the problem — finding a trap door means analyzing all the source of all the components, and for systems of millions of lines that work is frequently never done. That is why **code review** — peers reading code before it ships — is the structural counter, and why the census treats it as a defense rather than a courtesy.',
  },
  {
    kind: 'para',
    text: 'A stranger can wear a guard’s uniform and fool everybody. The **login spoofer** is the trojan wearing the system’s own uniform. The attacker leaves a program running at an unattended terminal, and the program paints a perfect login prompt. The next user types a name and a password. The program eats both, apologizes with a plausible error message, and exits — handing the terminal to the REAL login, which now asks in earnest. The user blames a typo and never checks again. The password is already gone. The defenses are procedural as much as technical: a nontrappable key sequence that summons the true prompt — the secure-attention idea behind the three-key salute on modern Windows — a usage message printed at the end of an interactive session, and, on the web side, checking that the address bar names the real site before feeding a password to a page.',
  },
  {
    kind: 'para',
    text: 'Picture a copy machine that keeps pouring words onto a page even after the page is full. The **buffer overflow** — the write past the end — is the fourth shape, and it deserves its own engine, two sections below, because its damage can be priced to the byte. The fifth and sixth shapes travel. A **virus** is a code fragment that attaches to a legitimate host program and needs that host — and usually a human courier — to spread: it rides exchanged files and downloaded programs. A **worm** is self-propagating: it uses the network to copy itself, needing neither host nor help, which is why a worm can infect thousands of machines overnight. The **multipartite virus** infects multiple parts of a system at once — boot sector, memory, and files — which makes it hard to detect and hard to contain. And **ransomware** turns cryptography from a defense into a weapon: it encrypts the target’s own data and sells the key back — a crime whose economics the crypto section of this lesson will illuminate from the defender’s side of the same tool.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The virus–worm distinction (the examination asks it)',
    text: 'A virus attaches and needs a host; a worm self-propagates and needs none. In five-year-old words: a virus is a cold you catch from a friend — it needs someone to carry it; a worm crawls from house to house all by itself. If the question says the code rode a file a human opened, it is a virus — the human did the carrying. If the question says the code copied itself from machine to machine over the network while everyone slept, it is a worm. Multipartite means one infection, many parts — boot sector and files together. Never write "worm virus" in an answer: pick the row the sentence belongs to and name it once.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'trojan horse', def: 'a program that does more than it says — useful in the open, malicious in the shadows, running with the rights of whoever ran it.' },
      { term: 'trap door (back door)', def: 'an undocumented shortcut left in a system by its designer or by an intruder — a known key that skips the guards.' },
      { term: 'logic bomb', def: 'a trap door armed by conditions — the code sleeps until its trigger fires, then acts.' },
      { term: 'login spoofer', def: 'a fake login prompt planted at a terminal — it eats the typed password, apologizes with an error, and steps aside for the real prompt.' },
      { term: 'virus', def: 'a code fragment that attaches to a host program and needs that host — and usually a human courier — to spread.' },
      { term: 'worm', def: 'self-propagating malware — it copies itself over the network, needing no host and no help.' },
      { term: 'stack canary', def: 'a random value planted between a function’s locals and its saved frame data, checked on every return — a smashed frame trips the check before the hijacked return is taken.' },
    ],
  },
  { kind: 'heading', text: 'The Smash: Pricing the Overflow' },
  {
    kind: 'para',
    text: 'Here is this seat’s first engine, and its arithmetic is entirely our own. Picture a stack frame as a tower of little drawers, built from the bottom up. When a C function runs, its stack frame is laid out exactly that way: a 64-byte buffer for its local data; directly above the buffer, the saved frame pointer — 8 bytes recording where the caller’s frame begins; and 8 bytes above that, the saved return address — the address the function jumps to when it finishes. Count the offsets honestly. The buffer owns offsets 0 through 63. The saved frame pointer owns 64 through 71. The return address sits at offset 72, owning 72 through 79. The frame is a machine for coming back — and the return address is its steering wheel.',
  },
  {
    kind: 'para',
    text: 'Now feed the frame an unbounded copy — the classic strcpy, which copies until it meets a terminator, with no regard for the buffer’s size. The outcome depends on how far the write runs past 64 bytes. A very small overflow may vanish into padding — allocations are often padded to 8- or 16-byte boundaries, and writing into unused padding harms nothing, though it is still out of bounds. A longer overflow lands on the next local variable and corrupts whatever it controls. But an overflow that exceeds the padding reaches the top of the frame — and at the very top sits the return address. That is the smash. Overwrite the return address, and when the function returns, it returns to an address the attacker chose. That is the whole trick. Really.',
  },
  {
    kind: 'figure',
    caption: 'The smash. The stack frame drawn as a column: the 64-byte buffer at offsets 0–63, the saved frame pointer at offsets 64–71, the saved return address at 72–79 — with the offset ruler at the left edge. The 80-byte input enters the buffer, and its last 16 bytes overflow it, covering exactly the saved frame pointer and the return address — the smash span 80. The ledger band states the arithmetic, and the defense band prices the stack canary: 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses.',
    svg: os92SmashSvg(),
  },
  {
    kind: 'para',
    text: 'Price it with the pinned numbers. An 80-byte input through the unbounded copy fills the 64-byte buffer and overflows by 80 − 64 = 16 bytes — and those 16 bytes land exactly on the saved frame pointer (8 bytes) and the saved return address (8 bytes). The whole ride — buffer, saved FP, return address — spans offsets 0 through 79: the smash span is 80. The attacker’s payload rides along in the input itself, and the overwritten return address points the function’s return at that payload — the classic payload spawns a shell. And here the chapter’s earlier machinery returns with teeth. The smashed process keeps executing with its own privileges, so a root-privileged daemon that gets smashed hands the attacker the kernel’s ring — 9.1’s ring ladder, climbed by a single strcpy. The write must dodge NULL bytes on its way — string copies stop at them — which is a constraint on the payload’s spelling, not on the theft.',
  },
  {
    kind: 'para',
    text: 'The attack is pernicious for economic reasons, not technical ones. Writing the exploit takes real skill — but only one person has to write it. Anyone with the finished exploit in hand can launch it: the script kiddie with rudimentary skills and a downloaded tool. And the smash travels through allowed channels. It arrives inside protocols the target expects to receive, so it rides straight past a perimeter firewall that dutifully allows the service — the contents of an allowed connection are exactly where it hides. That is why the defense census at the end of this lesson never puts its faith in one layer. Virus protection, logging, intrusion detection, and the firewall are named in one breath, because no single one of them stops everything.',
  },
  {
    kind: 'derivation',
    title: 'The smash, priced',
    statement: 'Given the frame — a 64-byte buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — price an 80-byte input through an unbounded copy.',
    steps: [
      { label: 'the buffer', formula: '0 \\ldots 63', explanation: 'the 64-byte buffer owns offsets 0 through 63 — the only memory the input is welcome to touch.' },
      { label: 'the saved frame pointer', formula: '64 + 8 = 72', explanation: '8 bytes above the buffer: the saved FP owns offsets 64 through 71.' },
      { label: 'the return address', formula: '72 + 8 = 80', explanation: '8 bytes above the saved FP: the return address sits at offset 72, owning 72 through 79 — offset 80 is the first byte past the smash.' },
      { label: 'the overflow', formula: '80 - 64 = 16', explanation: 'the input’s last 16 bytes have nowhere legal to go: they cover exactly the saved FP and the return address.' },
    ],
    result: '$80 - 64 = 16$ bytes of overflow = the saved frame pointer + the return address — the smash span is 80.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the smash.',
    steps: [
      'Take the frame as the census draws it: the 64-byte buffer at the bottom, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — so the return address begins at offset 72, and offset 80 is the first byte past the whole control region.',
      'So, feed an 80-byte input through the unbounded copy: bytes 0–63 fill the buffer exactly, and bytes 64–79 — the last 16 — are written past the end.',
      'Now, watch where the 16 land: offsets 64–71 overwrite the saved frame pointer, and offsets 72–79 overwrite the saved return address — the steering wheel of the frame is the attacker’s.',
      'Check the span: the input rides the whole column from 0 to 79 — the smash span is 80, and every byte of it is accounted for.',
      'Hence the price of the defense: a 64-bit stack canary sits between the locals and the saved control data, and it must be guessed blind — $2^{64}$ = 18,446,744,073,709,551,616 possibilities — before the smash can steer the return.',
    ],
    answer: 'the 80-byte input overflows by 16 bytes = the saved frame pointer + the return address; the smash span is 80, and the canary prices the blind guess at $2^{64}$ = 18,446,744,073,709,551,616.',
  },
  {
    kind: 'para',
    text: 'Three defenses share the load against the smash. The honest first line is the bounds-checked copy — strncpy with a size, the discipline strcpy lacks. The vulnerable-function family (strcpy, sprintf, gets) is a known roster, and good code reviews hunt it by name. The second is the **stack canary**: the compiler plants a random value between the locals and the saved frame data, and the function checks it before returning. Overwrite the return address and you necessarily trample the canary on the way — so the process aborts instead of returning to the payload. And guessing a 64-bit canary blind means $2^{64}$ = 18,446,744,073,709,551,616 possibilities — the arithmetic that makes the defense stick. The third is address space layout randomization — **ASLR** — which scatters the stack, the heap, and the libraries to unpredictable addresses, so even a working payload cannot say where it lives. And the deepest fix is linguistic: a language whose runtime refuses to write past the end of an array removes the bug class wholesale — a theme the virtual-machine lesson picks up again.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: program threats and the smash',
    text: 'The examination line names program threats and system-level threats together, and the census is the answer sheet: trojan (does more than it says), trap door (the undocumented shortcut), login spoofer (the fake prompt), virus (attaches, needs a host), worm (self-propagating, needs none). The smash arithmetic is this book’s own engine work, and every number is a repeat mark: 64-byte buffer, saved FP at 64–71, return address at 72, an 80-byte input = 16 bytes of overflow = the FP + the return address, the smash span 80, and a 64-bit canary worth $2^{64}$ = 18,446,744,073,709,551,616 blind guesses. Walk those numbers until they are yours — say them in your sleep.',
  },
  {
    kind: 'para',
    text: 'The program census has named the threats, and the smash has priced the most arithmetic of them. But programs are only one delivery vehicle. The next census counts the threats that arrive by wire — the worm that copies itself, the systematic knock of the port scan, and the flood economics of denying a door to everyone. After that come the tools: what cryptography is at census level, and how a manager uses it without owning its theory.',
  },
]

// ---------------------------------------------------------------------------
// 92 part part-os92-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.2, part b — The Security Mechanism Census ====================
// Figure builders: THE SALT LEDGER (same password, two hashes; the trial economics) + THE TWO ACCOUNT FILES (passwd 7 fields, shadow 9 fields) — both used in this part.

function os92SaltSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 436" role="img" aria-label="The salt ledger: two accounts, asha and biru, both with the password turtle — but salt 1 and salt 2, so two different stored hashes. A band states that a 16-bit salt gives 65,536 variants per password. The trial ledger prices the dictionary attack: unsalted, 10,000 trials; salted, 1,966,080,000 trials — 10,000 words × 3 hashes × 65,536 salts; the multiplier 196,608 = 3 × 65,536. The bottom band notes the salt is stored in the clear beside the hash — its job is difference, not secrecy." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE SALT LEDGER — SAME PASSWORD, TWO HASHES</text>

  <rect x="40" y="44" width="330" height="110" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="60" y="70" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>asha — the first account</text>
  <text x="60" y="92" font-size="10.5" fill="#64748b" ${F}>password: turtle · salt 1</text>
  <text x="60" y="114" font-size="10.5" fill="#334155" ${F}>stored hash: H(turtle, salt 1)</text>

  <rect x="390" y="44" width="330" height="110" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="410" y="70" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>biru — the second account</text>
  <text x="410" y="92" font-size="10.5" fill="#64748b" ${F}>password: turtle · salt 2</text>
  <text x="410" y="114" font-size="10.5" fill="#334155" ${F}>stored hash: H(turtle, salt 2)</text>

  <text x="380" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>same password — two salts — two different stored hashes</text>

  <rect x="28" y="192" width="704" height="54" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE 16-BIT SALT = 65,536 VARIANTS PER PASSWORD</text>
  <text x="380" y="234" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the salt is stored in the clear beside the hash — its job is not secrecy but difference</text>

  <rect x="28" y="262" width="220" height="100" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="138" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" ${F}>THE UNSALTED PRICE</text>
  <text x="138" y="312" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b" ${F}>10,000</text>
  <text x="138" y="332" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>trials — one sweep answers</text>
  <text x="138" y="346" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>every stored copy</text>

  <rect x="270" y="262" width="220" height="100" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" ${F}>THE SALTED PRICE</text>
  <text x="380" y="312" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b" ${F}>1,966,080,000</text>
  <text x="380" y="332" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>trials — 10,000 words × 3 hashes</text>
  <text x="380" y="346" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>× 65,536 salts each</text>

  <rect x="512" y="262" width="220" height="100" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="622" y="286" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" ${F}>THE MULTIPLIER</text>
  <text x="622" y="312" text-anchor="middle" font-size="16" font-weight="700" fill="#7c3aed" ${F}>196,608×</text>
  <text x="622" y="332" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>3 × 65,536 — the salt turns</text>
  <text x="622" y="346" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>one sweep into a campaign</text>

  <rect x="28" y="374" width="704" height="50" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="394" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>WHY THE SALT IS STORED IN THE CLEAR</text>
  <text x="380" y="414" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the attacker must hash the whole dictionary per account, per salt, every time — the cheap precomputed table dies</text>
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
      return `<rect x="${x}" y="64" width="95" height="54" rx="6" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="1.3"/>
  <text x="${x + 47}" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 47}" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  const shadowFields = ['login', 'hash', 'lastchg', 'min', 'max', 'warn', 'inactive', 'expire', 'flag']
  const shadowChips = shadowFields
    .map((name, i) => {
      const x = 28 + i * 78
      const hot = i === 1
      return `<rect x="${x}" y="162" width="73" height="54" rx="6" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="1.3"/>
  <text x="${x + 36}" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706" ${F}>${i + 1}</text>
  <text x="${x + 36}" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 404" role="img" aria-label="The two account files: /etc/passwd with seven fields — name, password, uid, gid, gecos, home, shell — the password field highlighted as the pointer field; and /etc/shadow with nine fields — login, hash, lastchg, min, max, warn, inactive, expire, flag — the hash field highlighted. The conventions band reads the second passwd field: x means the hash lives in shadow, the asterisk means the login is disabled, and blank means no password is required — the red flag. The bottom band: shadow is root-readable only, and passwd, chfn, chsh run setuid root." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TWO ACCOUNT FILES — SEVEN FIELDS, NINE FIELDS</text>

  <text x="380" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>/etc/passwd — SEVEN fields · one line per user · world-readable</text>
  ${passwdChips}

  <text x="380" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>/etc/shadow — NINE fields · root-readable only</text>
  ${shadowChips}

  <rect x="28" y="234" width="704" height="92" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE FIELD-2 CONVENTIONS — READ THE SECOND FIELD LIKE A LIGHT</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>x → the hash lives in /etc/shadow — the standard, healthy mark</text>
  <text x="380" y="296" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>* → the login is disabled — no password will ever match it</text>
  <text x="380" y="314" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${F}>blank → NO password required — the red flag: never leave one</text>

  <rect x="28" y="338" width="704" height="54" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="360" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>WHO MAY WRITE</text>
  <text x="380" y="380" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the shadow file is root-readable only — passwd, chfn, chsh run setuid root to edit one entry, one field</text>
</svg>`
}

export const blocks92b: Block[] = [
  { kind: 'heading', text: 'The System and Network Threats' },
  {
    kind: 'para',
    text: 'Program threats compound the moment the machine is networked — worldwide connectivity means worldwide attack surface, and the exposure arithmetic is brutal: the more services a system has enabled, and the more functions it allows, the more likely it is that one of them carries a bug worth exploiting. That is why modern systems strive to be secure by default: services arrive switched off at installation and are switched on deliberately, one by one. Every enabled service is a door, and every door is an obligation. How many doors does your house really need? And an intruder who compromises one humble machine has not necessarily won much — unless the machine’s value is its bandwidth. A captured desktop becomes a launchpad for attacks on others, a relay for spam, or a soldier in someone else’s flood. These **zombie** machines — serving their owners by day and their captors by night, without the owners’ knowledge — are why the inconsequential box on the desk is a security problem too, and why securing every machine, not just the valuable ones, is the standing rule.',
  },
  {
    kind: 'para',
    text: 'The worm is the network threat par excellence, and one witness is pinned for this lesson: the Morris Internet worm — the first, and it used the finger daemon. A daemon is a service that answers the network; finger answered requests for user information, and the worm reached in through it. Two facts give the worm its permanent place in the census. First, self-propagation: no human courier, no clicked attachment — the worm copies itself from machine to machine while everyone sleeps. That is the exact line that separates it from the virus. Second, the accident: the worm spread faster than its author intended, and the sheer load of its copying denied service to the machines it infected — a reminder that denial of service can arrive as a side effect rather than a purpose. Ever since, the perimeter’s reflex has been to refuse what the worm rode: the finger service is exactly what a sane firewall does not pass.',
  },
  {
    kind: 'para',
    text: '**Port scanning** is the systematic knock. It is not itself an attack — it is reconnaissance, the burglar walking the street and noting which windows open. The scanner attempts a connection to a specific port or a range of ports and reads the answers: which doors are open, which software answers behind them, which operating system runs the house. That last step is the fingerprinting step — and many servers make it easier by announcing their versions in protocol headers. The same tool in a defender’s hand is a vulnerability assessment — finding the services that should not be running at all. That dual use is the honest dilemma of the whole security toolkit: everything that can find a hole can also aim at one. Detection is the counter on the other side of the door. A scan is a burst of unusual knocks, and unusual is exactly what anomaly-based intrusion detection — met later in this lesson — is built to notice.',
  },
  {
    kind: 'para',
    text: 'The denial-of-service census closes the network section with the purest economics in the chapter. A **DoS attack** is not after secrets and not after service. Its goal is disruption, and its arithmetic is asymmetry — the attacker spends less than the defender loses. A flood of cheap requests can cost the sender pocket change while the target loses a day of business. The distributed variant, launched from many zombies at once toward one name, multiplies the asymmetry — and it is sometimes brazenly attached to a blackmail note. Prevention is nearly impossible for the same reason the attack is easy: the flood uses the same mechanisms as normal operation. The requests are well-formed, just many — so nothing at the protocol level distinguishes the attack from a very good day. Even the diagnosis is a census question: is the slowdown an attack or a flash crowd from a successful campaign? When prevention fails, the defense is detection and response — upstream filtering, added resources. That is why availability, the quietest of the five violations, has the loudest economics.',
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
    text: 'On an isolated machine, the operating system can trust its own channels — it controls every wire in the box. On a network, bits arrive from the wire with no reliable statement of who sent them, and they leave toward listeners nobody can count. **Cryptography** is the discipline that removes the need to trust the network. With keys, a recipient can verify that a message came from a machine possessing a certain key, and a sender can encode a message so that only the machine with the right key can read it. But this seat does not own the theory — a declaration, not an apology. The Cybersecurity book on the same shelf owns cryptography proper: the algorithms and their proofs. This lesson owns the manager’s census — what the shapes are, what they cost, and what an operating system uses them for.',
  },
  {
    kind: 'para',
    text: 'The first shape is **symmetric encryption**: one shared key does both jobs, encrypting and decrypting. Think of one little house key that both locks and unlocks the same door — and that both friends must carry. It is fast — fast enough for bulk data, files, whole disks — and it carries the census’s famous weakness: the **key-distribution problem**. Both sides must hold the same secret, and delivering a secret across a wire that may be watched is the very problem the key was meant to solve. Out-of-band delivery — a paper document, a whispered arrangement — works once but does not scale. A user wanting private conversations with many others would need one key per partner, and a fresh batch whenever any of them rotates.',
  },
  {
    kind: 'para',
    text: 'The second shape is **asymmetric encryption** — the public/private pair, like a mailbox: anyone can drop a letter in, but only the owner holds the little key that opens it. Either key undoes what the other does; the owner publishes one and guards the other. Anyone can encrypt a message to the owner with the public key, and only the owner can read it. And a message transformed with the private key can be verified by anyone holding the public one — that is **authentication**, proof of origin. The costs are honest: asymmetric computation is far more expensive than symmetric, so it is not used for bulk traffic. It is used for exactly the two jobs the manager cares about — authentication and key distribution. Typically it shakes hands, proves who is who, and hands over a fresh symmetric session key, which then carries the actual conversation at symmetric speed.',
  },
  {
    kind: 'para',
    text: 'Imagine a key as long as the message itself, truly random, used once and then burned. That is the **one-time pad** — the census’s perfect-but-impractical end, and it closes the list precisely because it is the boundary: unbreakable in principle, unmanageable in practice. Naming it is enough here; the Cybersecurity book prices its perfection and its impracticality properly. One more tool belongs in this census, because the rest of the lesson leans on it: the **hash function**. Easy to compute, hard to invert, and collision-resistant in the honest case: the same input always yields the same digest, and the digest does not give the input back. Hashing is how a system stores passwords without storing passwords — and the salt section below is what makes that storage honest.',
  },
  {
    kind: 'para',
    text: 'So what does the manager use cryptography for? Authentication — proving who sent a message. And key distribution — getting fresh secrets across the wire. Add the confidentiality of stored and moving data, the integrity check of the digest, and the weapon worn the other way: ransomware, which encrypts a victim’s data and auctions the key back. The exam census line is short enough to carry in one breath: symmetric = one shared key, fast, the distribution problem; asymmetric = the public/private pair, authentication and key distribution; one-time pad = perfect, impractical.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The cross-reference, declared',
    text: 'This book is a shelf, and the shelf divides labor. The Cybersecurity book owns cryptographic theory — the ciphers, the proofs, the protocol dances. This seat owns the census you just read: the three shapes, the two uses, and the manager’s judgment of when each earns its cost. If a question asks how a cipher works inside, it belongs to the other book. If it asks which shape solves key distribution, it belongs to this one — and the answer is the pair, not the shared key.',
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
    text: 'Who is at the door? Every login starts with that question. Everything in the protection system depends on being able to say who is running: 9.1’s domains bind rights to identities, and ch.2’s uid rides in every process. **User authentication** is the gate that decides, and it rests on one of three things, or a stack of them: something the user has (a key, a card), something the user knows (a name and a password), or something the user is (a fingerprint, a face, a voice). Passwords are the classic because they are easy to understand and easy to use — and their census of failures is equally classic. Guessed — from knowledge of the person, brute-force enumeration, or a dictionary sweep. Exposed — shoulder surfing, network sniffing, the note under the keyboard. Transferred — an authorized user sharing what should never be shared; the rule against shared accounts exists because a shared identity can be blamed on nobody.',
  },
  {
    kind: 'para',
    text: 'The **one-time password** answers interception. Think of a ticket torn up after one ride: the system issues a challenge, the user answers with a value computed from the challenge and a shared secret, and the answer is worthless the second time — an intercepted authenticator expires with the moment. **Two-factor authentication** stacks the bases: something you have plus something you know — a token that displays the right code only if the PIN was right. **Biometrics** authenticates by attribute, and its census line is a trade with no good corner. Tune the reader to almost never reject the true owner, and it admits an impostor now and then — the **false positive**. Tune it to almost never admit an impostor, and it locks out the true owner — the **false negative**. The trade cannot be removed, only positioned. That sentence is the examination answer.',
  },
  {
    kind: 'para',
    text: 'Now the storage problem, and the second engine. A system must verify a password at every login, yet must not store the password itself — so it stores a hash, and at each login it hashes what the user typed and compares. Hashing alone, though, has a hole the census must price: the same password always hashes to the same value. An attacker who steals the password file does not need to invert anything — the attacker runs the dictionary FORWARD. Hash every candidate word, compare against the file, and every account whose password is a dictionary word falls in one sweep. Worse, the precomputed table works forever: hash the 10,000 common words once, and every password file ever stolen afterward matches against it for free, because nothing about the target is baked into the table.',
  },
  {
    kind: 'para',
    text: 'Picture two friends who pick the same secret word — in an unsalted world their two hashes would look like identical name tags. The **salt** is the fix, and it is beautifully cheap: mix a random per-account value into the hash. The salt is not secret — it is stored in the clear beside the hash — its job is difference. A 16-bit salt gives 65,536 variants per password. Two users who chose the same password get two different stored hashes, because each hash was computed under its own salt. The precomputed table dies with that one difference. To cover a salted account, the attacker must hash the dictionary under that account’s salt. To be sure of covering any salt whatever, the attacker must hash each word under every salt. The figure draws the ledger; the derivation prices it; the illustration says it in one breath.',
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
    text: 'Chapter 8 walked the /etc census; this section lives in two of its files. The kernel knows numbers — a uid and a gid, carried by every process as ch.2 taught — and usernames live entirely in user space. The file that maps one to the other is /etc/passwd: one line per user, colon-separated, world-readable, because everything from ls to the mailer must translate numbers to names. The census is seven fields: name, password, uid, gid, gecos, home, shell. The name is the login. The password field is now a pointer, and its three marks get their own table below. The uid and gid are the numbers the kernel actually bills. The **gecos** is the free-text real name — the office directory, commas and all. Home is where the user lands. Shell is the program that runs when a terminal session starts.',
  },
  {
    kind: 'para',
    text: 'The second file exists because the first is too public. In the oldest systems the hash sat right in passwd — and since passwd must be readable by all, a stolen copy was a dictionary attack on a plate. The fix moved the secrets to /etc/shadow, root-readable only, and left the public mapping where it was. The shadow census is nine fields: login, hash, lastchg, min, max, warn, inactive, expire, flag. The login names the account. The hash holds the salted one-way derivation — never the password, and never recoverable from it. The remaining seven are the aging clock. Lastchg records the days since the password changed. Min is the days before another change is allowed. Max is the days after which a change is forced. Warn is the days of advance notice. Inactive is the idle days before the login freezes. Expire is the calendar day the account dies. Flag is a reserved slot. The count itself — nine against seven — is a repeat mark.',
  },
  {
    kind: 'para',
    text: 'Field 2 of /etc/passwd is where the two files shake hands, and its three marks deserve to be read like a light. An x means the hash lives in shadow — the standard, healthy arrangement on a configured system. An asterisk means the login is disabled: no typed password will ever match it, which is why the system’s own pseudo-accounts — the daemons that own services but never log in — wear it by design. And a blank field — two colons in a row — means NO password is required to log in: the red flag. It is not a disabled account; it is an open one. And it is exactly the login spoofer’s best friend, because there is nothing to eat and nothing to check.',
  },
  {
    kind: 'para',
    text: 'The craft’s last honesty is **setuid root**. Only root can write passwd and shadow — yet ordinary users must be able to change their own passwords, their shells, and their real names. The resolution is ch.8’s setuid lever, already priced there: passwd, chfn and chsh run setuid root, executing with root’s effective identity for exactly one narrow job. Passwd demands the old password first, then edits one entry and one field of it. That narrowness is the whole safety argument. It is why every setuid binary on a system is an audit item: the lever that lets a user touch root-owned files is one bug away from letting the user BE root, and a subverted setuid program has historically been the fastest escalator on the machine. 9.1’s least-privilege conscience is the standing review — the minimum rights, for the minimum time, and no more.',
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
    text: 'Two colons in a row — an empty second field — is not a disabled account. It is an account with NO password. The asterisk disables; the blank invites. Auditing a system includes sweeping every passwd line for the blank, because one passwordless login is a door the login spoofer does not even need to spoof. And the oldest account-hygiene rule on the shelf is the same sentence: never have a user able to log in without a password.',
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
    text: 'The practice craft now has its files, its marks, and its setuid discipline. What it lacks is the machinery that reads those files at login — the pluggable stack that turns one password check into four questions with four verdicts and one answer. That is the last engine, and it belongs to the final section.',
  },
]

// ---------------------------------------------------------------------------
// 92 part part-os92-c.ts
// ---------------------------------------------------------------------------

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
      return `<rect x="30" y="${y}" width="350" height="58" rx="8" fill="${fail ? '#e2e8f0' : '#e2e8f0'}" stroke="${fail ? '#dc2626' : '#2563eb'}" stroke-width="${fail ? 1.8 : 1.4}"/>
  <text x="46" y="${y + 24}" font-size="12" font-weight="700" fill="#1e293b" ${halo} ${F}>${name}</text>
  <text x="46" y="${y + 44}" font-size="9.5" font-weight="${fail ? 700 : 400}" fill="${fail ? '#dc2626' : '#64748b'}" ${F}>${verdict}</text>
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
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE PAM STACK — FOUR MODULES, ONE VERDICT</text>

  ${modSvg}

  <rect x="404" y="46" width="328" height="104" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="568" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${F}>THE CONTROL CENSUS</text>
  <text x="568" y="90" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>required — a failure is recorded, the walk keeps counting</text>
  <text x="568" y="106" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>requisite — a failure stops the count and aborts on the spot</text>
  <text x="568" y="126" text-anchor="middle" font-size="9.5" fill="#64748b" ${F}>sufficient — a success stops the stack happy (not used here)</text>

  <rect x="404" y="166" width="328" height="100" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="568" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE WALK, LEDGERED</text>
  <text x="568" y="210" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>all four modules execute — the requisite is last</text>
  <text x="568" y="226" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>the three required modules accumulate their pass verdicts</text>
  <text x="568" y="246" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626" ${F}>the requisite failure aborts the login — the verdict is DENY</text>

  <rect x="404" y="282" width="328" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="568" y="302" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>THE PASS CANNOT RESCUE THE FAIL</text>
  <text x="568" y="322" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>three accumulated passes and one requisite failure — the failure wins</text>

  <rect x="28" y="354" width="704" height="48" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="376" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>THE FUNCTION BEHIND THE WALK — auth: can this user log in?</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>login hands the question to PAM · PAM walks the stack · PAM returns one verdict</text>
</svg>`
}

export const blocks92c: Block[] = [
  { kind: 'heading', text: 'The PAM Stack: Our Own Walk' },
  {
    kind: 'para',
    text: 'Why does the login program not simply read shadow and compare hashes? It could — and so could ssh, the screen saver, the mail server, and every other program that ever asked who is there. But picture every shop in town hiring its own private guard, each trained a different way. That was the naive answer — every program builds its own authentication — and it was the horror that motivated the design: a hundred hand-rolled password checks, each with its own bugs, none of them upgradable, and a new authentication scheme meaning a new edit to every program on the machine. The fix is **PAM** — pluggable authentication modules — a framework of shared libraries that the application hands the user to. The application asks PAM to perform a function; PAM walks a configured stack of modules and returns one verdict. And this is ch.8’s craft deepening: the login program you met there does its real authentication work through PAM, and the setuid tools of the last section consult it too.',
  },
  {
    kind: 'para',
    text: 'PAM answers four function types — auth (authenticate this user), account (is the account permitted this service), session (set up or tear down per-session work), and password (change the credential). The configuration lives in /etc/pam.d, one file per application, and each line has three fields: a function type, a **control argument**, and a module. Function and module work as a pair — the same module can behave differently per function, checking a password under auth and setting one under password. And the lines STACK: one function’s file runs several lines in order, with the control argument saying what each verdict is worth. The control census has three simple flags. sufficient: a success is enough — stop the stack happy. requisite: a failure is final — stop the stack now. required: the verdict is recorded and the walk keeps counting — a required failure dooms the outcome, but the remaining lines still run, so the caller learns only THAT the login failed, never WHICH line failed.',
  },
  {
    kind: 'para',
    text: 'Here is this lesson’s own stack — ours, composed for the walk, on banked ground. Four modules in order. pam_securetty (required) — root may log in only from terminals the policy trusts, the first gate a would-be administrator meets. pam_unix (required) — the classic password check against the hash store, the salt arithmetic of the last section doing its work. pam_tally (required) — the failed-attempt counter, the brake that makes brute force expensive. pam_nologin (requisite) — the maintenance lock, which fails whenever the system has declared that nobody logs in today. On this walk the first three pass and the fourth fails. What does PAM do? Can you guess before you read on?',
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
    text: 'One check is one point of failure and one policy forced on every application. A stack composes: the secure-terminal rule, the password check, the attempt counter, and the maintenance lock are four independent modules, each replaceable without touching the others. Swap the password module for a biometric one, and the other three lines never notice. The stack is 9.1’s mechanism-versus-policy split worn as an interface: the flags are the mechanism, the file is the policy, and an administrator edits policy without ever rewriting mechanism.',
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
    text: 'A castle with a garrison, a wall, and a moat beats the castle with only a wall. That is **defense in depth** — more layers beat fewer layers, because any single layer can fail. With the threats priced, close with what a manager actually runs. The four-level chain from the opening returns here as the surveyor’s map — physical, network, operating system, application — and the human factor sits beside it. Even an authorized user can be duped, which is why education is on the checklist and why the strongest lock loses to a borrowed key. The census that follows is the standard checklist, and every item answers a row of the threat census opened at the top of this lesson.',
  },
  {
    kind: 'para',
    text: 'Virus protection is the signature and the heuristic. The **signature** defense scans for known patterns — the bytes that make up a known virus — and disinfects what it recognizes. Its honesty is that it knows only what it has seen. That is why **polymorphic** viruses, which change their bytes each time they copy, force the scanners toward families of patterns rather than single fingerprints. The **heuristic** defense watches behavior instead. A process opening an executable file for writing is suspicious unless it is a compiler, and code run in a watched sandbox reveals its intentions before it is allowed out unmonitored. The arms race between the two halves of that scanner is the census’s living edge — the defenders publish, the malware mutates, and the catalog grows.',
  },
  {
    kind: 'para',
    text: 'Auditing and logging are the record — and the record is a defense. Authentication failures and authorization failures tell the story of an attempt in progress: the same account missing its password all night is a dictionary attack writing its own confession. Accounting anomalies catch what the guards missed. One of the early UNIX break-ins was caught not by any guard at all but by an accountant’s eye on the billing logs — a mismatch too small to be anything but an intruder. The cost is honest: logging everything eats performance and floods the reader. So the craft is logging the suspicious selectively and reading the trail often — a log nobody reads is a diary, not a defense.',
  },
  {
    kind: 'para',
    text: 'Intrusion detection is the census of the unusual, and it comes in two temperaments. **Signature-based detection** matches known-bad patterns — the string that names a known attack against a UNIX system, the shape of a known exploit. It is precise, and it is blind to anything invented after its signatures were written — the **zero-day** gap. **Anomaly detection** builds a model of normal and flags the deviation: a daemon whose system-call pattern drifts, a user logging in at an hour they never use. It can catch the never-seen-before, but its model of normal is a guess. Benchmark it on an already-compromised system and the intrusion is learned as normal, and even a clean benchmark yields false alarms. The false-alarm arithmetic is the census’s warning: at a million audit records a day, even a tiny false-alarm rate buries the one real intrusion in a heap of noise, and an administrator buried in alarms learns to ignore them. So a low false-alarm rate is a usability requirement, not a luxury.',
  },
  {
    kind: 'para',
    text: 'The **firewall** is the perimeter: a computer, appliance, or router between the trusted and the untrusted, limiting access by source and destination address, by port, and by direction, and logging every connection it passes. Its best-known topology is the **DMZ** — the demilitarized zone, a semitrusted band between the Internet and the company machines, where the public servers live. The connections flow Internet → DMZ and company → Internet, but never DMZ → company. So a broken web server still cannot reach the payroll database, and the database server sits behind a wall even its own public face cannot cross. The firewall’s honesty is what it cannot do. It stops nothing that tunnels inside an allowed protocol — the smash that rides an allowed HTTP connection through the open port. It is as vulnerable to flooding as anything else on the wire. And its classic blind spot is **spoofing** — the packet wearing a trusted address that the rule trusts.',
  },
  {
    kind: 'para',
    text: '**System hardening** is the quietest defense and the cheapest: patch, and remove doors. Every unpatched bug is a public fact — the vendor’s advisory names the hole, and the attacker reads advisories too — and every enabled service is a surface where a bug can answer. Hardening is the practice of applying patches promptly and disabling every service the machine does not need, keeping secure by default true after installation. Least services, least privilege, least doors. It is 9.1’s conscience again, worn at the machine-room scale — the minimum rights, for the minimum time, on every machine on the floor.',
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
    text: '9.1’s protection chapter met compartmentalization as a principle — subvert one component and another fence still holds — and the DMZ is its network face. The public server is expected to be broken some day, so it lives in the band where breaking it buys nothing. The same principle returns one level up in 9.3, where the fence becomes the virtual machine — and the deployment story hands onward to the Cloud Computing shelf, the book’s declared doorstep.',
  },
  { kind: 'heading', text: 'Close: The Checklist Every System Runs' },
  {
    kind: 'para',
    text: 'Read the lesson back as a checklist, because that is what it is. Name the violation — read, modify, destroy, use, or block — and you know what the attacker is after. Name the program threat — trojan, trap door, login spoofer, overflow, virus, worm — and you know how it arrives. Price the smash: 64-byte buffer, saved FP at 64–71, return address at 72, an 80-byte input is 16 bytes of overflow, the smash span is 80, and a 64-bit canary prices the blind guess at $2^{64}$ = 18,446,744,073,709,551,616. Price the salt: 65,536 variants per password, and a 10,000-word dictionary against 3 stored hashes costs 10,000 trials unsalted and 1,966,080,000 salted — a 196,608× multiplier. Walk the stack: required keeps counting, requisite stops the count, and the four-module walk ends DENY with all four modules executed. Then run the defense census, in depth, and read the logs.',
  },
  {
    kind: 'para',
    text: 'The GATE CSE and UGC NET lines keep this whole ground alive, and this seat serves the named syllabus line nearly word for word — security: program threats, system and network threats, cryptography, user authentication. Program threats are the census of this lesson’s second section. The system and network threats are the worm, the scan, and the flood. Cryptography is the declared census of the fifth section. User authentication is the salt engine, the two account files, and the PAM walk. Lesson 9.1 carried the earlier half of the same line — protection and the access matrix — and the virtual-machines line is 9.3’s, where the fence becomes the machine. A chapter that can price an attack to the byte and a defense to the guess is ready for both halves of its examination.',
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
        q: 'An intruder plants a small daemon on the office billing machine. From that night on, the machine quietly serves files to strangers while the office pays the electricity. Under the five-violation census, what exactly happened?',
        options: [
          'A breach of confidentiality — the machine’s data was read without authorization.',
          'A breach of integrity — the machine’s data was modified without authorization.',
          'A theft of service — the machine’s resources are used without authorization, and the owner pays.',
          'A breach of availability — the machine’s data was destroyed without authorization.',
          'A denial of service — the strangers blocked the office’s legitimate use of the machine.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census line: theft of service is unauthorized USE of resources — the daemon spends the machine’s compute, storage, and bandwidth on strangers, and the bill lands on the owner. Option 0 fails because nothing was read out: the violation is not disclosure but consumption — reading data would be confidentiality’s breach. Option 1 fails because nothing was modified: the books are intact. Option 3 fails because nothing was destroyed: availability’s breach is unauthorized DESTRUCTION of data, and every record still sits on the disk. Option 4 fails on direction: denial of service BLOCKS legitimate use — and here the machine still serves its owners perfectly. It merely serves strangers too.',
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

// ---------------------------------------------------------------------------
// 93 part part-os93-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 9.3, part a — Virtual Machines: the Manager Managed ====================
// Figure builders: THE TYPE LADDER (the three hypervisor placements) + THE BUILDING BLOCKS (trap-and-emulate, popf, binary translation, VT-x/AMD-V).

function os93TypeLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const colX = [26, 278, 530]
  const titleBands = colX
    .map(
      (x, i) =>
        `<rect x="${x}" y="40" width="204" height="26" rx="6" fill="#2563eb"/>
  <text x="${x + 102}" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>${
          ['TYPE 0 — FIRMWARE PARTITION', 'TYPE 1 — BARE-METAL', 'TYPE 2 — HOSTED'][i]
        }</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 392" role="img" aria-label="The type ladder: three hypervisor types over one shared hardware band. Type 0, the firmware partition — guests one per partition on dedicated CPUs, memory and I/O; the hypervisor encoded in firmware and loaded at boot; the creation fails if the two vCPUs are not free; named witnesses IBM LPAR and Oracle LDOM. Type 1, bare-metal — the guests are whole operating systems; the hypervisor is a special-purpose OS on the metal whose processes are guest operating systems; named witnesses Xen, Hyper-V, KVM and vSphere ESXi. Type 2, hosted — the guest is a whole OS with its own virtual hardware; the VMM an ordinary application; the host OS runs it like any other process; named witnesses VirtualBox and VMware Workstation." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TYPE LADDER — THREE PLACEMENTS OF THE MANAGER</text>

  ${titleBands}

  <rect x="26" y="76" width="204" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="38" y="94" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the guests — one per partition</text>
  <text x="38" y="110" font-size="10" fill="#334155" ${F}>on dedicated resources: CPUs,</text>
  <text x="38" y="126" font-size="10" fill="#334155" ${F}>memory, I/O — carved at boot</text>
  <text x="38" y="142" font-size="10" fill="#64748b" ${F}>each is a native OS on its slice</text>

  <rect x="26" y="172" width="204" height="108" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="38" y="192" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the hypervisor — encoded in</text>
  <text x="38" y="208" font-size="10" fill="#334155" ${F}>firmware, loaded at boot;</text>
  <text x="38" y="224" font-size="10" fill="#334155" ${F}>hardware does the partitioning</text>
  <text x="38" y="250" font-size="10" font-weight="700" fill="#dc2626" ${F}>creation FAILS if the two</text>
  <text x="38" y="266" font-size="10" font-weight="700" fill="#dc2626" ${F}>vCPUs are not free</text>

  <rect x="278" y="76" width="204" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="290" y="94" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the guests — whole operating</text>
  <text x="290" y="110" font-size="10" fill="#334155" ${F}>systems, kernel and all, each</text>
  <text x="290" y="126" font-size="10" fill="#334155" ${F}>believing it owns the machine</text>
  <text x="290" y="142" font-size="10" fill="#64748b" ${F}>multiple OSes on one box</text>

  <rect x="278" y="172" width="204" height="108" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="290" y="192" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the hypervisor — a special-</text>
  <text x="290" y="208" font-size="10" fill="#334155" ${F}>purpose OS on the metal; its</text>
  <text x="290" y="224" font-size="10" fill="#334155" ${F}>processes are guest OSes —</text>
  <text x="290" y="240" font-size="10" fill="#334155" ${F}>the data-center OS</text>
  <text x="290" y="266" font-size="10" font-weight="700" fill="#d97706" ${F}>the OS runs INSIDE the VMs</text>

  <rect x="530" y="76" width="204" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="542" y="94" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the guest — a whole OS with</text>
  <text x="542" y="110" font-size="10" fill="#334155" ${F}>its own virtual hardware</text>

  <rect x="530" y="132" width="204" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="542" y="150" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the VMM — an ordinary</text>
  <text x="542" y="166" font-size="10" fill="#334155" ${F}>application, with a window</text>

  <rect x="530" y="188" width="204" height="92" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="542" y="206" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>the host OS — Linux, Windows,</text>
  <text x="542" y="222" font-size="10" fill="#334155" ${F}>macOS: it runs the VMM like</text>
  <text x="542" y="238" font-size="10" fill="#334155" ${F}>any other process — the host</text>
  <text x="542" y="254" font-size="10" fill="#334155" ${F}>does not know what happens</text>
  <text x="542" y="270" font-size="10" fill="#334155" ${F}>inside the VMM</text>

  <rect x="26" y="288" width="708" height="34" rx="6" fill="#2563eb"/>
  <text x="380" y="309" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${halo} ${F}>the hardware — CPU · memory · I/O</text>

  <line x1="26" y1="336" x2="734" y2="336" stroke="#94a3b8" stroke-width="1.2"/>

  <text x="128" y="358" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>IBM LPAR · Oracle LDOM</text>
  <text x="128" y="376" text-anchor="middle" font-size="10" fill="#334155" ${F}>the firmware partition — dedicated</text>
  <text x="380" y="358" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${F}>Xen · Hyper-V · KVM · vSphere ESXi</text>
  <text x="380" y="376" text-anchor="middle" font-size="10" fill="#334155" ${F}>the bare-metal hypervisor</text>
  <text x="632" y="358" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${F}>VirtualBox · VMware Workstation</text>
  <text x="632" y="376" text-anchor="middle" font-size="10" fill="#334155" ${F}>the hosted application</text>
</svg>`
}

function os93BuildingBlocksSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const band = (
    y: number,
    n: string,
    title: string,
    lines: string[],
    chips: [string, string][],
    danger: boolean
  ): string => {
    const stroke = danger ? '#dc2626' : '#2563eb'
    const fill = danger ? '#e2e8f0' : '#e2e8f0'
    const chipBoxes = chips
      .map((c, i) => {
        const cx = 430 + i * 110
        const cstroke = [danger ? '#dc2626' : '#d97706', '#2563eb', '#059669'][i]
        return `<rect x="${cx}" y="${y + 38}" width="84" height="44" rx="7" fill="${danger ? '#e2e8f0' : fill}" stroke="${cstroke}" stroke-width="1.4"/>
  <text x="${cx + 42}" y="${y + 56}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${c[0]}</text>
  <text x="${cx + 42}" y="${y + 71}" text-anchor="middle" font-size="9.5" fill="#334155" ${halo} ${F}>${c[1]}</text>`
      })
      .join('\n  ')
    const arrows = [0, 1]
      .map(i => {
        const x1 = 516 + i * 110
        const x2 = 536 + i * 110
        return `<line x1="${x1}" y1="${y + 60}" x2="${x2}" y2="${y + 60}" stroke="${danger ? '#dc2626' : '#7c3aed'}" stroke-width="1.8" marker-end="url(#os93b${danger ? 'R' : 'A'})"/>`
      })
      .join('\n  ')
    const textLines = lines
      .map((l, i) => `<text x="80" y="${y + 44 + i * 16}" font-size="10" fill="#334155" ${halo} ${F}>${l}</text>`)
      .join('\n  ')
    return `<rect x="26" y="${y}" width="708" height="100" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${danger ? 1.5 : 1.3}"/>
  <circle cx="52" cy="${y + 50}" r="15" fill="#7c3aed"/>
  <text x="52" y="${y + 54.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" ${F}>${n}</text>
  <text x="80" y="${y + 24}" font-size="11.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${title}</text>
  ${textLines}
  ${chipBoxes}
  ${arrows}
  ${danger ? `<text x="527" y="${y + 52}" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626" ${halo} ${F}>×</text>` : ''}`
  }
  return `<svg viewBox="0 0 760 514" role="img" aria-label="The building blocks of virtualization in four bands. Band one, trap-and-emulate: the guest kernel tries privilege, the VMM traps and emulates it, control returns — fidelity kept. Band two, the x86 honesty: popf in user mode sets only some flags and raises no trap — the VMM never gains control. Band three, binary translation, the 1998 VMware answer: the VMM scans the guest code, rewrites the special instructions, caches the translations. Band four, hardware virtualization: Intel VT-x and AMD-V give root and nonroot modes — the guest runs in nonroot, a privileged try exits to root, the trap is real again. The footer runs the arc: trap-and-emulate, then binary translation, then the hardware making the traps real." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os93bA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
    <marker id="os93bR" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE BUILDING BLOCKS — FROM THE CLASSIC TRAP TO THE REAL ONE</text>

  ${band(38, '1', 'TRAP-AND-EMULATE — the classic method', [
    'the guest runs in physical user mode; a privileged attempt',
    'is an error there — the trap opens the gate into the VMM,',
    'which emulates and returns — the guest sees nothing',
  ], [['guest kernel', 'tries privilege'], ['the VMM traps,', 'emulates it'], ['control returns', '— fidelity kept']], false)}

  ${band(146, '2', 'THE X86 HONESTY — popf does NOT trap in user mode', [
    'popf loads the flags from the stack: in kernel mode it',
    'replaces them all; in user mode only some — silently,',
    'and with no trap: the VMM never sees it — emulation fails',
  ], [['popf in', 'user mode'], ['some flags set,', 'NO trap raised'], ['the VMM never', 'gains control']], true)}

  ${band(254, '3', 'BINARY TRANSLATION — the 1998 answer (VMware)', [
    'in virtual kernel mode the VMM reads the next instructions',
    'the special ones are REWRITTEN as safe sequences that',
    'update the VCPU; each translation is cached — paid once',
  ], [['the VMM scans', 'the guest code'], ['special ops', 'rewritten'], ['translations', 'cached, reused']], false)}

  ${band(362, '4', 'HARDWARE VIRTUALIZATION — Intel VT-x · AMD-V', [
    'the CPU grows root and nonroot modes; the guest runs in',
    'nonroot, and a privileged attempt EXITS to root — where',
    'the VMM waits: the trap is real again, translation retires',
  ], [['guest runs in', 'nonroot mode'], ['privileged try', 'exits to root'], ['the VMM handles', 'it — real traps']], false)}

  <rect x="26" y="470" width="708" height="36" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="380" y="493" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155" ${F}>trap-and-emulate (the classic) → binary translation (the x86 workaround, 1998) → Intel VT-x · AMD-V (the traps made real again)</text>
</svg>`
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 9.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson92: Lesson = {
  id: 'os-security-mechanism-census',
  number: '9.2',
  title: 'The Security Mechanism Census',
  concepts: [
        'the five violations: confidentiality, integrity, availability, theft of service, denial of service',
    'the program-threat census: trojan, trap door, login spoofer, overflow, virus, worm',
    'the smash geometry: 64-byte buffer, return address at 72, the 80-byte span',
    'the canary: a $2^{64}$ blind guess',
    'cryptography at census level: symmetric, asymmetric, the one-time pad (the Cybersecurity cross-reference declared)',
    'the salt arithmetic: 65,536 variants, the 196,608x dictionary multiplier',
    'the Linux craft: /etc/passwd 7 fields, /etc/shadow 9 fields, the field-2 conventions',
    'the PAM stack: required accumulates, requisite aborts',
    'the defense census: virus protection, auditing, IDS, firewall, hardening',
  ],
  objectives: [
        'recite the five potential violations with their verbs',
    'narrate the smash and the canary defense',
    'price the salt multiplier on a dictionary attack',
    'read a passwd and a shadow line field by field',
    'walk a PAM stack to its verdict',
    'recite the defense census',
  ],
  prerequisites: [
        'os-protection-domains-access-matrices',
    'os-the-process-concept',
  ],
  sources: [
        'cs-os-osc10e-ch16-17',
    'cs-os-hlw3e-ch7',
  ],
  blocks: [...blocks92a, ...blocks92b, ...blocks92c],
}

