import type { Block } from '../../../src/data/library/types'

// ==================== seat 9.2, part a — The Security Mechanism Census ====================
// Figure builders: THE FIVE VIOLATIONS (the security-problem census panel) + THE SMASH (the stack frame, the 80-byte input, the canary) — both used in this part.

function os92ViolationsSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows: [string, string, string, string][] = [
    ['1', 'Breach of confidentiality', 'the secret leaves — data read by a party with no right to it', 'READ'],
    ['2', 'Breach of integrity', 'the record is rewritten — data modified by an unauthorized hand', 'MODIFY'],
    ['3', 'Breach of availability', 'the record dies — data destroyed, the archive wiped', 'DESTROY'],
    ['4', 'Theft of service', 'the machine works for a stranger — resources used, unpaid', 'USE'],
    ['5', 'Denial of service', 'the door is jammed — legitimate use blocked, the service stalls', 'BLOCK'],
  ]
  const rowSvg = rows
    .map(([n, name, gloss, verb], i) => {
      const y = 42 + i * 70
      return `<rect x="28" y="${y}" width="704" height="62" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
  <circle cx="54" cy="${y + 31}" r="14" fill="#16a34a"/>
  <text x="54" y="${y + 36}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff" ${F}>${n}</text>
  <text x="84" y="${y + 25}" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>${name}</text>
  <text x="84" y="${y + 46}" font-size="10" fill="#65a30d" ${F}>${gloss}</text>
  <rect x="536" y="${y + 16}" width="176" height="30" rx="15" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="624" y="${y + 36}" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${F}>${verb}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 508" role="img" aria-label="The five violations census: five rows — breach of confidentiality is unauthorized READ, breach of integrity is unauthorized MODIFY, breach of availability is unauthorized DESTROY, theft of service is unauthorized USE, denial of service is BLOCKING legitimate use. Lower bands: threat is the potential for a violation, attack is the attempt to break security, and intruder, hacker and attacker are the honest synonyms; every defense in the lesson answers one of these five rows." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE FIVE VIOLATIONS — THE SECURITY PROBLEM’S CENSUS</text>

  ${rowSvg}

  <rect x="28" y="398" width="704" height="48" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="418" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THREAT = THE POTENTIAL · ATTACK = THE ATTEMPT</text>
  <text x="380" y="436" text-anchor="middle" font-size="10" fill="#166534" ${F}>the threat is the discovered hole; the attack is the try — intruder · hacker · attacker: the honest synonyms</text>

  <rect x="28" y="456" width="704" height="40" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="481" text-anchor="middle" font-size="10.5" fill="#0f766e" ${F}>every defense in this census answers one of these five rows — read · modify · destroy · use · block</text>
</svg>`
}

function os92SmashSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 508" role="img" aria-label="The smash: the stack frame drawn as a column — a 64-byte buffer at offsets 0 through 63, the saved frame pointer 8 bytes above it at offsets 64 through 71, and the saved return address at offset 72 through 79. An 80-byte input enters the buffer; its last 16 bytes overflow it, covering exactly the saved frame pointer and the return address — the smash span 80. The ledger band states the arithmetic, and the defense band names the stack canary: a 64-bit canary means 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os92smA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE SMASH — THE STACK FRAME AND THE 80-BYTE INPUT</text>

  <text x="40" y="52" text-anchor="end" font-size="9" fill="#0f766e" ${F}>offset</text>
  <line x1="44" y1="64" x2="70" y2="64" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="67" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>80</text>
  <line x1="44" y1="122" x2="70" y2="122" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="125" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>72</text>
  <line x1="44" y1="180" x2="70" y2="180" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="183" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>64</text>
  <line x1="44" y1="288" x2="70" y2="288" stroke="#d97706" stroke-width="1.2"/>
  <text x="40" y="291" text-anchor="end" font-size="9.5" font-weight="700" fill="#d97706" ${F}>0</text>

  <rect x="70" y="64" width="230" height="54" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
  <text x="185" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>saved return address</text>
  <text x="185" y="104" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>offset 72 · 8 bytes</text>

  <rect x="70" y="122" width="230" height="54" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.8"/>
  <text x="185" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo} ${F}>saved frame pointer (FP)</text>
  <text x="185" y="162" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>offset 64 · 8 bytes</text>

  <rect x="70" y="180" width="230" height="108" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="185" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>the 64-byte buffer</text>
  <text x="185" y="246" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>offsets 0–63 · the legal home</text>

  <rect x="322" y="64" width="190" height="112" rx="8" fill="#fef3c7" stroke="#dc2626" stroke-width="1.6"/>
  <text x="417" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE 16-BYTE OVERFLOW</text>
  <text x="417" y="108" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>saved FP — offsets 64–71</text>
  <text x="417" y="126" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>return address — 72–79</text>
  <text x="417" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>the smash span: 80</text>
  <line x1="300" y1="120" x2="322" y2="120" stroke="#dc2626" stroke-width="1.4"/>

  <text x="454" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${halo} ${F}>the 80-byte input</text>
  <line x1="600" y1="234" x2="308" y2="234" stroke="#ea580c" stroke-width="2.2" marker-end="url(#os92smA)"/>
  <text x="454" y="256" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>bytes 64–79 have nowhere legal to go</text>

  <rect x="322" y="280" width="404" height="88" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="338" y="302" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>THE LEDGER</text>
  <text x="338" y="320" font-size="10" fill="#166534" ${F}>80-byte input − 64-byte buffer = 16 bytes of overflow</text>
  <text x="338" y="338" font-size="10" fill="#166534" ${F}>the 16 bytes = the saved FP (8) + the return address (8)</text>
  <text x="338" y="356" font-size="10" fill="#166534" ${F}>the return address sits at offset 72 — 8 bytes above the saved FP</text>

  <rect x="28" y="386" width="704" height="52" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="408" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THE DEFENSE — THE STACK CANARY</text>
  <text x="380" y="428" text-anchor="middle" font-size="10" fill="#166534" ${F}>a random value checked on return — a 64-bit canary = 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses</text>

  <rect x="28" y="450" width="704" height="44" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="380" y="470" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>WHY IT IS CALLED A SMASH</text>
  <text x="380" y="486" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>overwrite the return address and the function returns to the attacker’s code — the program counter itself</text>
</svg>`
}

export const blocks92a: Block[] = [
  { kind: 'heading', text: 'The War at the Door: From the Guard’s Law to the Attacker' },
  {
    kind: 'para',
    text: 'Lesson 9.1 built the guard’s law. Protection, that lesson argued, is the internal job — a body of law for what the running system may do to its own objects, with the access matrix as its ledger and the principle of least privilege as its conscience. But every mechanism in that chapter rested on one quiet assumption: that the users, and the programs they run, conform to the intended use of the resources. This lesson begins where that assumption dies. Security is the external war — guarding the system’s resources against unauthorized access, malicious destruction or alteration, and the accidental introduction of inconsistency — and its first honesty is uncomfortable: total security cannot be achieved. What a system can do is make breaches rare rather than routine, and price the attacker’s work high enough to deter almost everyone.',
  },
  {
    kind: 'para',
    text: 'Security violations come in two flavors, and the split matters. Accidental misuse — the typo that deletes a quarter of the ledger, the first programming exercise that spawns subprocesses forever — is the easier half, and protection mechanisms are the core of accident avoidance: the matrix denies what was never granted, so a mistake cannot become a breach. Malicious misuse is the harder half, because the attacker reads the same manual the defender does and hunts the gap between the rules and their enforcement. Defenses are measured at four levels — physical, network, operating system, application — and the model is a chain: a vulnerability in any one level can compromise the whole, so a system is only as strong as its weakest link. This book’s seat is the operating-system level and the user-facing craft just above it; the human level — social engineering, the convincing phone call, the phishing page — is named honestly and left at the door.',
  },
  {
    kind: 'para',
    text: 'Two words keep the census honest, so fix them before the lists begin. A threat is the potential for a security violation — the discovered hole, the flaw that could be used, whether or not anyone ever comes for it. An attack is the attempt to break security — the exploit in motion, aimed at a threat. The party on the other side goes by three honest synonyms: intruder, hacker, attacker. This lesson is a census in the old sense — a counting of what exists — and it runs in one arc: the five ways a system can be violated; the programs that do the violating; this seat’s two own engines of arithmetic, the smash and the salt; the Linux practice craft where the war is fought by file; and the census of defenses a manager actually runs.',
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
    caption: 'The five violations — the security problem’s census panel. Each row names the violation, the honest one-liner, and the unauthorized act in one verb: confidentiality is READ, integrity is MODIFY, availability is DESTROY, theft of service is USE, denial of service is BLOCK. The lower bands fix the vocabulary: threat is the potential, attack is the attempt, and intruder, hacker, attacker are the synonyms.',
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
    text: 'A system is secure if its resources are used and accessed as intended under all circumstances. Since that ideal cannot be fully reached, security work is the craft of making violations rare, expensive, and visible: rare through least privilege, expensive through arithmetic like the canary and the salt, visible through logging and intrusion detection. The five-row census above is the threat model every operating system carries in its head.',
  },
  {
    kind: 'para',
    text: 'Read the census line by line, because each row prices a different criminal. Confidentiality breaches are typically the intruder’s goal — captured secrets turn directly into money. Integrity breaches pass liability to an innocent party or quietly modify the source of a trusted program — the most patient crime in the list. Availability breaches are the vandal’s row — havoc and bragging rights rather than gain, and website defacement is their common face. Theft of service is the squatter’s row: an intruder installs a daemon that turns the machine into a file server for strangers, and the owner pays the electricity. Denial of service is the jammer’s row — and the only one that is sometimes accidental: a flash crowd, or a buggy first program that loops on process creation, can deny service as effectively as a deliberate flood.',
  },
  { kind: 'heading', text: 'The Program-Threat Census' },
  {
    kind: 'para',
    text: 'Why do threats start with programs? Because processes and the kernel are the only workers a computer has: nothing happens on the machine except by code running somewhere. So the attacker’s common goal is to leave behind a program that breaches security, or to make an honest program misbehave — and even most nonprogram events aim at exactly that. Breaking in once is useful; leaving behind a back-door daemon that keeps the door open even if the original exploit is patched is far more useful. The census that follows counts the classic shapes this takes, and one shape — the buffer overflow — is so arithmetic-rich that it gets its own engine section right after.',
  },
  {
    kind: 'para',
    text: 'The trojan horse is a program that does more than it says. The free chess-clock app keeps perfect time — and ships the contact list to a server nobody mentioned. The danger is jurisdictional: the program runs with the rights of whoever ran it, so if it is executed in a domain with wide rights — an administrator’s, say — it escalates privileges through no cleverness of its own. Trojans thrive exactly where the principle of least privilege is violated: a system that allows by default more than a task needs hands the horse a wider kingdom to loot. That is why 9.1’s conscience — grant the minimum rights the task needs, revoke when done — returns in this chapter as a security control, not just a design aesthetic.',
  },
  {
    kind: 'para',
    text: 'The trap door — the back door — is the undocumented shortcut left in by the designer: code that watches for a magic user number or a magic password and steps around every guard when it sees one. The bank programmer’s classic rounds half-cents into his own account for years; the nastier variant is the logic bomb, a trap door armed by conditions — the code sleeps until the payroll file names a departed employee, then fires. The darkest version patches the compiler itself, so every binary it builds carries the door while every source file stays clean: a search of the source finds nothing, because the door is not in the source. Detection is the problem — finding a trap door means analyzing all the source of all the components, which for systems of millions of lines is work that is frequently never done. That is why code review — peers reading code before it ships — is the structural counter, and why the census treats it as a defense rather than a courtesy.',
  },
  {
    kind: 'para',
    text: 'The login spoofer is the trojan wearing the system’s own uniform. The attacker leaves a program running at an unattended terminal, and the program paints a perfect login prompt. The next user types a name and a password; the program eats both, apologizes with a plausible error message, and exits — handing the terminal to the REAL login, which now asks in earnest. The user blames a typo and never checks again, and the password is already gone. The defenses are procedural as much as technical: a nontrappable key sequence that summons the true prompt — the secure-attention idea behind the three-key salute on modern Windows — a usage message printed at the end of an interactive session, and, on the web side, checking that the address bar names the real site before feeding a password to a page.',
  },
  {
    kind: 'para',
    text: 'The buffer overflow — the write past the end — is the fourth shape, and it deserves its own engine, two sections below, because its damage can be priced to the byte. The fifth and sixth shapes travel. A virus is a code fragment that attaches to a legitimate host program and needs that host — and usually a human courier — to spread: it rides exchanged files and downloaded programs. A worm is self-propagating: it uses the network to copy itself, needing neither host nor help, which is why a worm can infect thousands of machines overnight. The multipartite virus infects multiple parts of a system at once — boot sector, memory, and files — which makes it hard to detect and hard to contain. And ransomware turns cryptography from a defense into a weapon: it encrypts the target’s own data and sells the key back — a crime whose economics the crypto section of this lesson will illuminate from the defender’s side of the same tool.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The virus–worm distinction (the examination asks it)',
    text: 'A virus attaches and needs a host; a worm self-propagates and needs none. If the question says the code rode a file a human opened, it is a virus — the human did the carrying. If the question says the code copied itself from machine to machine over the network while everyone slept, it is a worm. Multipartite means one infection, many parts — boot sector and files together. Never write "worm virus" in an answer: pick the row the sentence belongs to and name it once.',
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
      { term: 'stack canary', def: 'a random value planted between a function’s locals and its saved frame data, checked on return — a smashed frame trips the check before the hijacked return is taken.' },
    ],
  },
  { kind: 'heading', text: 'The Smash: Pricing the Overflow' },
  {
    kind: 'para',
    text: 'Here is this seat’s first engine, and its arithmetic is entirely our own. When a C function runs, its stack frame is laid out from the bottom up: a 64-byte buffer for its local data; directly above the buffer, the saved frame pointer — 8 bytes recording where the caller’s frame begins; and 8 bytes above that, the saved return address — the address the function jumps to when it finishes. Count the offsets honestly: the buffer owns offsets 0 through 63; the saved frame pointer owns 64 through 71; the return address sits at offset 72, owning 72 through 79. The frame is a machine for coming back — and the return address is its steering wheel.',
  },
  {
    kind: 'para',
    text: 'Now feed the frame an unbounded copy — the classic strcpy, which copies until it meets a terminator, with no regard for the buffer’s size. The outcome depends on how far the write runs past 64 bytes. A very small overflow may vanish into padding — allocations are often padded to 8- or 16-byte boundaries, and writing into unused padding harms nothing, though it is still out of bounds. A longer overflow lands on the next local variable and corrupts whatever it controls. But an overflow that exceeds the padding reaches the top of the frame — and at the very top sits the return address. That is the smash: overwrite the return address, and when the function returns, it returns to an address the attacker chose.',
  },
  {
    kind: 'figure',
    caption: 'The smash. The stack frame drawn as a column: the 64-byte buffer at offsets 0–63, the saved frame pointer at offsets 64–71, the saved return address at 72–79 — with the offset ruler at the left edge. The 80-byte input enters the buffer, and its last 16 bytes overflow it, covering exactly the saved frame pointer and the return address — the smash span 80. The ledger band states the arithmetic, and the defense band prices the stack canary: 2⁶⁴ = 18,446,744,073,709,551,616 blind guesses.',
    svg: os92SmashSvg(),
  },
  {
    kind: 'para',
    text: 'Price it with the pinned numbers. An 80-byte input through the unbounded copy fills the 64-byte buffer and overflows by 80 − 64 = 16 bytes — and those 16 bytes land exactly on the saved frame pointer (8 bytes) and the saved return address (8 bytes). The whole ride — buffer, saved FP, return address — spans offsets 0 through 79: the smash span is 80. The attacker’s payload rides along in the input itself, and the overwritten return address points the function’s return at that payload — the classic payload spawns a shell. And here the chapter’s earlier machinery returns with teeth: the smashed process keeps executing with its own privileges, so a root-privileged daemon that gets smashed hands the attacker the kernel’s ring — 9.1’s ring ladder, climbed by a single strcpy. The write must dodge NULL bytes on its way — string copies stop at them — which is a constraint on the payload’s spelling, not on the theft.',
  },
  {
    kind: 'para',
    text: 'The attack is pernicious for economic reasons, not technical ones. Writing the exploit takes real skill — but only one person has to write it: anyone with the finished exploit in hand can launch it, the script kiddie with rudimentary skills and a downloaded tool. And the smash travels through allowed channels: it arrives inside protocols the target expects to receive, so it rides straight past a perimeter firewall that dutifully allows the service — the contents of an allowed connection are exactly where it hides. That is why the defense census at the end of this lesson never puts its faith in one layer: virus protection, logging, intrusion detection, and the firewall are named in one breath, because no single one of them stops everything.',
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
    text: 'Three defenses share the load against the smash. The honest first line is the bounds-checked copy — strncpy with a size, the discipline strcpy lacks; the vulnerable-function family (strcpy, sprintf, gets) is a known roster, and good code reviews hunt it by name. The second is the stack canary: the compiler plants a random value between the locals and the saved frame data, and the function checks it before returning. Overwrite the return address and you necessarily trample the canary on the way — so the process aborts instead of returning to the payload, and guessing a 64-bit canary blind means $2^{64}$ = 18,446,744,073,709,551,616 possibilities, the arithmetic that makes the defense stick. The third is address space layout randomization — ASLR — which scatters the stack, the heap, and the libraries to unpredictable addresses, so even a working payload cannot say where it lives. And the deepest fix is linguistic: a language whose runtime refuses to write past the end of an array removes the bug class wholesale — a theme the virtual-machine lesson picks up again.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: program threats and the smash',
    text: 'The examination line names program threats and system-level threats together, and the census is the answer sheet: trojan (does more than it says), trap door (the undocumented shortcut), login spoofer (the fake prompt), virus (attaches, needs a host), worm (self-propagating, needs none). The smash arithmetic is this book’s own engine work, and every number is a repeat mark: 64-byte buffer, saved FP at 64–71, return address at 72, an 80-byte input = 16 bytes of overflow = the FP + the return address, the smash span 80, and a 64-bit canary worth $2^{64}$ = 18,446,744,073,709,551,616 blind guesses. Walk those numbers until they are yours.',
  },
  {
    kind: 'para',
    text: 'The program census has named the threats and the smash has priced the most arithmetic of them. But programs are only one delivery vehicle: the next census counts the threats that arrive by wire — the worm that copies itself, the systematic knock of the port scan, and the flood economics of denying a door to everyone. After that, the tools: what cryptography is at census level, and how a manager uses it without owning its theory.',
  },
]
