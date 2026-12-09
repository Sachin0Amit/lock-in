import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 9.R — 'Unit 9 Completion Review' — part A
// (builders for the two opening figures — THE UNIT CENSUS and THE
// CONCEPT MAP — plus the FIRST third of the lesson: the opening, the
// unit census of the three engine-verified flagships restated exactly
// from the pin table, and the concept map walked edge by edge with
// every bridge from the earlier chapters named.
// Pinned ground: pins-os9.txt sections A-D, quoted exactly; quiz key
// V-OS9R [1, 2, 4, 3, 0] lives in part C.)
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 1 — THE UNIT CENSUS. The unit as one shelf: the chapter-8
// doorpost, three seat cards carrying the engine-verified flagship
// numbers (the matrix roster, the two arithmetics, the overcommit
// ledger and the layer walk), and the chapter-10 doorpost.
// ---------------------------------------------------------------------
function os9RCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const doorL = ['the practice pole', 'ended at a boundary', 'it could feel but', 'not name: mode strings,', 'setuid bits, root-', 'readable files — the', 'law arrives in this', 'chapter']
  const c91 = ['4 domains × 5 objects', '20 cells · 14 non-empty', 'ACL columns: 4,4,2,2,2', 'capability rows: 3,3,4,4', 'the same 14, two ways', 'transfer: D4’s tape → D2', 'switch: a rebind,', 'zero crossings', 'the gate walk: 4 syscalls', '+ 1 interrupt = 5 gates']
  const c92 = ['the smash: offset 72,', 'span 80 — 64 + 8 + 8', 'the canary: 2⁶⁴ blind', 'guesses at the return', 'the salt: 65,536 variants', 'the multiplier: 196,608×', 'passwd 7 fields ·', 'shadow 9 · the PAM stack:', 'three required pass,', 'one requisite fails']
  const c93 = ['24 GB on 16 GB — 1.5', 'the dedup saving: 4 GB', 'the round trip: 4 crossings', 'the 5-layer image walk', 'the 6th COW layer', 'the fence: namespaces', '+ cgroups, no new kernel', 'the ladder: 0 · 1 · 2', 'popf does not trap —', 'binary translation']
  const doorR = ['the manager on one', 'page — boot to file,', 'the craft census:', 'Gantt traces, banker’s', 'tables, fault arithmetic', '— and the doorsteps:', 'Distributed Systems,', 'Cloud Computing']
  let body = ''
  // left doorpost
  body += `
<rect x="20" y="96" width="168" height="280" rx="10" fill="#ffedd5" stroke="#0d9488" stroke-width="1.6"/>
<text x="104" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>CH. 8 · THE POLE</text>`
  for (let i = 0; i < doorL.length; i++) {
    body += `\n<text x="104" y="${146 + i * 17}" text-anchor="middle" font-size="10.5" fill="#166534">${doorL[i]}</text>`
  }
  // the three seat cards
  const cards = [
    { x: 204, title: '9.1 · THE MATRIX', lines: c91 },
    { x: 440, title: '9.2 · THE MECHANISMS', lines: c92 },
    { x: 676, title: '9.3 · THE MANAGER MANAGED', lines: c93 },
  ]
  for (const c of cards) {
    const cx = c.x + 108
    body += `
<rect x="${c.x}" y="96" width="216" height="280" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/>
<text x="${cx}" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${c.title}</text>`
    for (let i = 0; i < c.lines.length; i++) {
      body += `\n<text x="${cx}" y="${146 + i * 18}" text-anchor="middle" font-size="10.5" fill="#166534">${c.lines[i]}</text>`
    }
  }
  // right doorpost
  body += `
<rect x="904" y="96" width="196" height="280" rx="10" fill="#ffedd5" stroke="#0d9488" stroke-width="1.6"/>
<text x="1002" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>CH. 10 · THE SYNTHESIS</text>`
  for (let i = 0; i < doorR.length; i++) {
    body += `\n<text x="1002" y="${146 + i * 17}" text-anchor="middle" font-size="10.5" fill="#166534">${doorR[i]}</text>`
  }
  // the four amber arrows
  const arrows = [
    [190, 202], [422, 436], [658, 672], [894, 902],
  ]
  for (const a of arrows) {
    body += `
<line x1="${a[0]}" y1="236" x2="${a[1] - 3}" y2="236" stroke="#d97706" stroke-width="1.8"/>${head(a[1], 236, 1, 0, '#d97706')}`
  }
  return `<svg viewBox="0 0 1120 460" role="img" aria-label="The unit census as one shelf: chapter 8’s practice pole at the left doorpost hands the boundary to seat 9.1, the access matrix — four domains by five objects, twenty cells with fourteen non-empty, ACL columns counting 4, 4, 2, 2 and 2 against capability rows counting 3, 3, 4 and 4, the same fourteen read two ways, the transfer of D4’s tape rights to D2, the switch as a rebind with zero crossings, and the gate walk of four syscalls plus one timer interrupt equal to five gates. Seat 9.2, the mechanisms: the smash arithmetic with the return address at offset 72 and the 80-byte span, the 64-bit canary charging 2 to the 64 blind guesses, the salt’s 65,536 variants, the 196,608-times dictionary multiplier, passwd’s seven fields, shadow’s nine, and the PAM stack of three required modules and one failing requisite. Seat 9.3, the manager managed: 24 GB configured on a 16-GB host at ratio 1.5, the 4-GB dedup saving, the four-crossing round trip, the five-layer image walk with the sixth copy-on-write layer, the namespace-plus-cgroup fence, and the type ladder 0, 1 and 2. Chapter 10’s synthesis stands at the right doorpost with the manager on one page, the craft census, and the Distributed Systems and Cloud Computing doorsteps." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="120" cy="80" r="2"/><circle cx="400" cy="74" r="2"/><circle cx="700" cy="82" r="2"/><circle cx="1010" cy="76" r="2"/>
    <circle cx="250" cy="398" r="2"/><circle cx="560" cy="404" r="2"/><circle cx="860" cy="398" r="2"/><circle cx="1090" cy="400" r="2"/>
  </g>
  <text x="560" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE UNIT CENSUS — three seats, three engine-verified flagships</text>
  <text x="560" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>every number below is pinned — quoted from the table, never paraphrased</text>${body}
  <text x="560" y="430" text-anchor="middle" font-size="11.5" fill="#0d9488" ${halo}>the flagships are restated from the pin table — a review that paraphrases its numbers fails you in the examination hall</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 2 — THE CONCEPT MAP. The unit as three walked lines —
// the protection line (ring ladder → domain → matrix → the two
// readings → the portals → revocation), the security line (the five
// violations → program threats → the smash → the salt → the PAM stack)
// and the virtualization line (trap-and-emulate → the type ladder →
// the overcommit ledger → the container fence → the layer walk) — with
// the four chapter bridges tagged in amber and every edge named.
// ---------------------------------------------------------------------
function os9RConceptMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const lanes = [
    {
      title: 'THE PROTECTION LINE · 9.1', y: 128, w: 172, step: 200, fill: '#fef3c7',
      edges: ['identity in a ring', 'the pairs collect', 'the same 14 two ways', 'transfer and switch', 'the holder chased'],
      nodes: [
        { tag: 'ch.1’s mode bit', t: 'THE RING LADDER', l: ['rings 0-3; two used:', 'kernel 0 · user 3', 'the crossings are gates'] },
        { tag: 'ch.2’s uid', t: 'THE DOMAIN', l: ['the set of pairs an', 'account may touch —', 'uid · gid · pid'] },
        { tag: '', t: 'THE MATRIX', l: ['4 domains × 5 objects', '20 cells · 14 filled', 'mechanism, not policy'] },
        { tag: '', t: 'TWO READINGS', l: ['the column: an ACL', 'the row: a capability', 'both count the same 14'] },
        { tag: '', t: 'THE PORTALS', l: ['copy needs transfer,', 'switch needs switch —', 'a rebind, zero gates'] },
        { tag: '', t: 'REVOCATION', l: ['worst case: scan all 14', 'back-pointers: one edit', 'the row chases holders'] },
      ],
    },
    {
      title: 'THE SECURITY LINE · 9.2', y: 314, w: 210, step: 240, fill: '#ffedd5',
      edges: ['the threats cash them', 'the overflow geometry', 'the defense’s arithmetic', 'the stack guards login'],
      nodes: [
        { tag: '', t: 'THE FIVE VIOLATIONS', l: ['read · modify · destroy', 'use · block — five ways', 'threat: the potential'] },
        { tag: '', t: 'PROGRAM THREATS', l: ['trojan · trap · spoofer', 'overflow · virus · worm', 'the smash geometry'] },
        { tag: '', t: 'THE SMASH', l: ['the return address sits', 'at offset 72 · span 80', 'canary: 2⁶⁴ blind guesses'] },
        { tag: 'ch.8’s /etc', t: 'THE SALT', l: ['65,536 variants,', 'the 196,608× multiplier', '/etc/shadow: 9 fields'] },
        { tag: '', t: 'THE PAM STACK', l: ['three required, one', 'requisite — verdicts', 'accumulate, then stop'] },
      ],
    },
    {
      title: 'THE VIRTUALIZATION LINE · 9.3', y: 500, w: 210, step: 240, fill: '#fef3c7',
      edges: ['the implementations', 'the guests overbook', 'the lighter fence', 'the image walk'],
      nodes: [
        { tag: 'ch.6’s page tables', t: 'TRAP-AND-EMULATE', l: ['the privileged trap,', 'the VMM emulates —', 'the guest’s shadow tables'] },
        { tag: '', t: 'THE TYPE LADDER', l: ['0 firmware · 1 bare', 'metal · 2 hosted —', 'each rung a price'] },
        { tag: '', t: 'THE OVERCOMMIT LEDGER', l: ['24 GB on 16 GB — 1.5', 'the dedup saving: 4 GB', 'the round trip: 4 crossings'] },
        { tag: '', t: 'THE CONTAINER FENCE', l: ['namespaces give views,', 'cgroups give ceilings —', 'no guest kernel boots'] },
        { tag: '', t: 'THE LAYER WALK', l: ['reads walk top-down,', 'writes copy up into', 'the 6th COW layer'] },
      ],
    },
  ]
  let body = ''
  for (const lane of lanes) {
    const nodeY = lane.y
    const cy = nodeY + 46
    body += `
<text x="24" y="${nodeY - 24}" font-size="12" font-weight="700" fill="#0f766e" ${halo}>${lane.title}</text>`
    for (let i = 0; i < lane.nodes.length; i++) {
      const n = lane.nodes[i]
      const x = 24 + i * lane.step
      const cx = x + lane.w / 2
      if (n.tag.length > 0) {
        body += `\n<text x="${cx}" y="${nodeY - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>${n.tag}</text>`
      }
      body += `
<rect x="${x}" y="${nodeY}" width="${lane.w}" height="92" rx="8" fill="${lane.fill}" stroke="#16a34a" stroke-width="1.4"/>
<text x="${cx}" y="${nodeY + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${n.t}</text>
<text x="${cx}" y="${nodeY + 42}" text-anchor="middle" font-size="10.5" fill="#166534">${n.l[0]}</text>
<text x="${cx}" y="${nodeY + 57}" text-anchor="middle" font-size="10.5" fill="#166534">${n.l[1]}</text>
<text x="${cx}" y="${nodeY + 72}" text-anchor="middle" font-size="10.5" fill="#166534">${n.l[2]}</text>`
      if (i < lane.nodes.length - 1) {
        const gx = x + lane.w
        body += `
<line x1="${gx + 2}" y1="${cy}" x2="${gx + lane.step - lane.w - 6}" y2="${cy}" stroke="#d97706" stroke-width="1.8"/>${head(gx + lane.step - lane.w - 4, cy, 1, 0, '#d97706')}
<text x="${gx + (lane.step - lane.w) / 2}" y="${nodeY + 112}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>${lane.edges[i]}</text>`
      }
    }
  }
  return `<svg viewBox="0 0 1220 720" role="img" aria-label="The concept map of the unit as three walked lines. The protection line of seat 9.1: the ring ladder — four rings, two used, kernel ring 0 and user ring 3, crossings as gates — feeds the domain, the set of pairs an account may touch; the pairs collect into the matrix, four domains by five objects with twenty cells and fourteen filled; the matrix reads two ways, the ACL column and the capability row counting the same fourteen; the portals — copy needing transfer, switch needing switch, a rebind with zero gates — lead to revocation, worst case a scan of all fourteen, one edit with back-pointers. The security line of seat 9.2: the five violations — read, modify, destroy, use, block — cashed by the program threats, trojan, trap, spoofer, overflow, virus and worm; the smash geometry with the return address at offset 72, span 80 and the canary charging 2 to the 64 blind guesses; the salt with 65,536 variants and the 196,608-times multiplier; the PAM stack of three required modules and one requisite. The virtualization line of seat 9.3: trap-and-emulate with the guest’s shadow tables feeding the type ladder — 0 firmware, 1 bare metal, 2 hosted — the overcommit ledger of 24 GB on 16 GB at 1.5 with the 4-GB dedup saving and the four-crossing round trip, the container fence of namespaces and cgroups, and the layer walk ending at the 6th copy-on-write layer. The four bridges are tagged in amber: chapter 1’s mode bit feeds the ring ladder, chapter 2’s uid feeds the domain, chapter 6’s page tables feed the guest’s shadow tables, chapter 8’s /etc feeds the shadow file." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="72" r="2"/><circle cx="600" cy="66" r="2"/><circle cx="1000" cy="74" r="2"/><circle cx="1180" cy="70" r="2"/>
    <circle cx="120" cy="282" r="2"/><circle cx="700" cy="472" r="2"/><circle cx="1180" cy="620" r="2"/><circle cx="60" cy="658" r="2"/>
  </g>
  <text x="610" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE CONCEPT MAP — three lines through the unit, every edge named</text>
  <text x="610" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the four bridges from earlier chapters are tagged in amber on the nodes they feed</text>${body}
  <line x1="24" y1="268" x2="1196" y2="268" stroke="#fcd34d" stroke-width="1"/>
  <line x1="24" y1="454" x2="1196" y2="454" stroke="#fcd34d" stroke-width="1"/>
  <line x1="24" y1="640" x2="1196" y2="640" stroke="#fcd34d" stroke-width="1"/>
  <text x="610" y="664" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>THE FOUR BRIDGES · ch.1’s mode bit → the ring ladder · ch.2’s uid → the domain · ch.6’s page tables → the guest’s shadow tables · ch.8’s /etc → the shadow file</text>
  <text x="610" y="686" text-anchor="middle" font-size="10.5" fill="#166534" ${halo}>THE BLOODLINES · mechanism vs policy — the matrix enforces, the policy fills it · least privilege — the minimum rights, the salt, the fence</text>
  <text x="610" y="708" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>the manager managed — the hypervisor runs the OS the way the OS runs the process: the chapter-1 arc, one level up</text>
</svg>`
}

export const blocks9Ra: Block[] = [
  { kind: 'heading', text: 'The Unit in One Census' },
  {
    kind: 'para',
    text: 'The book began with a machine that could run only one program, and it has arrived here: a machine that can be many machines at once, for guests that must not touch each other, behind a boundary the earlier chapters kept approaching without naming it. Chapter 9 spent three seats drawing that boundary from three sides. Seat 9.1 drew the law — protection, the internal body of rules for what a running process may do to the system’s own objects, written as an access matrix that reads two ways. Seat 9.2 drew the war — security, the external fight over confidentiality, integrity, availability, service and access, fought with canaries, salts and a login stack that counts its verdicts. Seat 9.3 drew the recursion — the manager managed, a hypervisor presenting the machine to operating systems the way the operating system presents it to processes. This lesson is the unit’s closing move: it gathers the engine-verified flagships, draws the map with every bridge named, traces the three bloodlines, reprices the honest trades, and then demands evidence — a self-test ladder you climb cold, a drill week that splits keepers from forgettables, and a doorstep into chapter 10, where the whole book waits to be said on one page.',
  },
  {
    kind: 'para',
    text: 'A completion review owes you honesty about its own shape, so here is the route before you travel it. First the census — the three flagships restated exactly as the engine verified them, because a review that paraphrases its numbers will fail you in an examination hall. Second the concept map — three lines walked edge by edge, with the four bridges from chapters 1, 2, 6 and 8 named on the nodes they feed. Third the three bloodlines — mechanism versus policy, least privilege, the manager managed — the unit’s logic as opposed to its geography. Fourth the honest trades, repriced in full sentences: the column against the row, the canary against the overflow, the machine against the fence, the type ladder priced rung by rung. Fifth the self-test ladder — six engines across three rungs, spanning all three seats, with the cousin arithmetic worked in front of you. Sixth the spaced-repetition week — what you re-derive against what you merely re-name. And last the doorstep to chapter 10, the synthesis that closes the book.',
  },
  {
    kind: 'para',
    text: 'Use the review in three passes, and resist the urge to read it once. Pass one: the census and the map — remind yourself what the unit owns and how the seats depend on each other. Pass two, a day later and cold: the self-test ladder and the exercise sets, no notes, graded against the keys and not against the feeling of having understood. Pass three, spread across the week: the drill plan, keepers re-derived from nothing and forgettables merely re-named. The review is deliberately the unit’s hardest lesson, because it is the only one that asks you to produce rather than recognize — the same standard the examination will apply, applied first by you, while there is still time to repair what it finds.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '**9.1 — the law: domains and the access matrix.** The goals census: protection is the internal job, security the external war, and mechanism versus policy is the load-bearing split — the mechanism enforces, the policy decides; least privilege (need-to-know) grants the minimum rights the task needs and revokes them when done. The ring census: x86 defines four rings 0 through 3, mainstream systems use two — kernel ring 0, user ring 3 — and the ring law says ring $i$ provides a subset of the functionality of ring $j$ for any $j < i$; the crossings are gates, and a ring-3 process issuing 4 syscalls and taking 1 timer interrupt crosses 5 gates — 4 syscall gates plus 1 trap gate. The roster, our own: D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer, over ledger.txt, rates.txt, invoice.txt, the tape drive and the log stream — 20 cells, 14 non-empty; D4 shares D1’s rights on ledger.txt and rates.txt and is strictly wider on the tape (D1 append only, D4 read and append); the writers of rates.txt are D1 and D4, the appenders of the log stream D3 and D4. The two readings: the ACL columns count 4, 4, 2, 2, 2 and the capability rows 3, 3, 4, 4 — the same fourteen two ways. The portals: copy is legal only where transfer sits in the cell, switch only where switch sits; the switch is a capability-list rebind with zero hardware crossings. Revocation: without indirection, worst case all 14 non-empty cells; with back-pointers, the single entry.',
      '**9.2 — the war: threats and the mechanism census.** The five violations: confidentiality (unauthorized reading), integrity (unauthorized modification), availability (unauthorized destruction), theft of service (unauthorized use), denial of service (blocking legitimate use) — threat the potential, attack the attempt. The program threats: trojan horse, trap or back door, login spoofer, buffer overflow, virus (attaches, needs a host), worm (self-propagating, needs none). The smash arithmetic, our own: a 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that — offset 72; an 80-byte input overflows by 16 bytes, the saved FP plus the return address — span 80; the 64-bit canary charges $2^{64} = 18,446,744,073,709,551,616$ blind guesses. The salt arithmetic: a 16-bit salt gives 65,536 variants per password, and a 10,000-word dictionary against 3 stored hashes costs 10,000 trials unsalted but $10{,}000 \\times 3 \\times 65{,}536 = 1{,}966{,}080{,}000$ salted — a 196,608-fold multiplier. The practice census: /etc/passwd seven fields, /etc/shadow nine, the shadow file root-readable only, passwd, chfn and chsh running setuid root, and the four-module PAM stack — three required modules that pass and a requisite that fails fast after all four executed.',
      '**9.3 — the recursion: the manager managed.** The definition census: virtualization is one machine presented as many (or many as one), the hypervisor provides the guest an interface identical to the bare machine, and Popek and Goldberg named the formal requirements in 1974. The building block: trap-and-emulate — with the x86 honesty that popf does not trap in user mode, so pure trap-and-emulate failed until binary translation (the 1998 answer) rewrote the guest’s privileged instructions, and Intel VT-x and AMD-V later made the traps real again. The type ladder: type 0 the firmware partition (IBM LPAR, Oracle LDOM — dedicated, creation fails if the two vCPUs are not free and unallocated), type 1 the bare-metal hypervisor (Xen, Hyper-V, KVM, vSphere/ESXi), type 2 the hosted hypervisor (VirtualBox, VMware Workstation and Fusion, Parallels). The overcommit ledger, our own: a 16-GB host runs three guests configured for 8 GB each — 24 GB against 16 GB, ratio 1.5 — and with 25% of each guest’s resident memory identical, the 3 × 2 GB shared down to one copy saves 4 GB. The mode crossings: a type-2 guest syscall round trip is 2 forward crossings times 2 directions — 4. The container census: the fence is namespaces (pid, net, mnt, uts, ipc, user) plus cgroups (CPU, memory, IO) around a process, with no guest kernel to boot; and the 5-layer image walk ends in the fresh 6th copy-on-write layer.',
    ],
  },
  {
    kind: 'table',
    caption: 'The unit census: three seats, three engine-verified flagships, three one-line verdicts.',
    head: ['Seat', 'The engine-verified flagship', 'The one-line verdict'],
    rows: [
      ['9.1 · the law', 'the 4×5 roster — 20 cells, 14 non-empty; ACL columns 4,4,2,2,2 against capability rows 3,3,4,4; the transfer walk and the 5-gate arithmetic', 'one matrix, read the column way and the row way — the same fourteen counted twice, and the policy fills what the mechanism enforces'],
      ['9.2 · the war', 'the smash (offset 72, span 80, the $2^{64}$ canary) beside the salt (65,536 variants, the 196,608× multiplier); passwd 7 fields, shadow 9, the PAM stack', 'five violations, a census of threats, and mechanisms that price the attacker’s arithmetic instead of wishing it away'],
      ['9.3 · the recursion', 'the overcommit ledger (24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving) beside the 5-layer walk into the 6th COW layer; the 4-crossing round trip', 'the manager managed one level up — and the lighter fence that shares the kernel it never boots'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The unit census as one shelf: chapter 8’s practice pole at the left doorpost hands the boundary to the three seat cards — 9.1’s matrix roster with the two readings and the 5-gate walk, 9.2’s smash and salt arithmetic with the passwd/shadow censuses and the PAM stack, 9.3’s overcommit ledger with the layer walk, the fence and the type ladder — and chapter 10’s synthesis stands at the right doorpost with the manager on one page, the craft census and the two doorsteps.',
    svg: os9RCensusSvg(),
  },
  {
    kind: 'para',
    text: 'Read the three rows together and a shared anatomy appears. Every seat ends in arithmetic that fits on one line: 9.1’s fourteen non-empty cells counted two ways; 9.2’s offset 72, span 80, the salt’s 65,536 variants and the 196,608× multiplier; 9.3’s ratio 1.5 with the 4-GB saving and the 4-crossing round trip. Every seat owns a census before it owns an opinion — the violations, the threats, the types — and every census in the unit is our own: the D1-through-D4 roster, the smash geometry, the three-guest ledger, the five-layer image, none of them borrowed from the books the engine banked as reference. And every seat pays the earlier chapters back: chapter 1’s dual-mode bit returns twice, once as the ring ladder and once as the hypervisor’s problem; chapter 2’s uid returns as the domain; chapter 6’s page tables return as the guest’s shadow tables; chapter 8’s /etc returns as the shadow file. That is what a capstone unit is for — not new machinery so much as the old machinery, seen from the boundary.',
  },
  {
    kind: 'formula',
    name: 'The overcommit ratio in one line',
    latex: '\\text{ratio} = \\frac{\\text{configured}}{\\text{physical}}',
    note: 'with 9.3’s ledger: 24 GB configured over 16 GB physical gives 1.5 — the honest lever behind cloud oversubscription, once the 4-GB dedup saving is banked. The self-test’s cousin prices 32 GB over 24 GB by the same division, and the method, not the number, is what transfers.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One boundary, three sides',
    text: 'The unit is one question toured through three rooms, and each room answers the side of the question the previous room left open. What may touch what, inside the machine? — the protection matrix. What happens when someone touches what they may not? — the security war. And what if the whole machine itself is the thing being shared? — the manager managed. The GATE CSE S8 and UGC NET U5 registers read the unit the same way, and the ledger names both lines: ‘Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication’ and ‘Virtual machines: types and implementations, virtualization’. Every flagship restated in this review serves one of those two lines, and the cryptography clause belongs to the Cybersecurity book by declared contract — this seat owns the census, the neighbour owns the theory.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'protection vs security', def: 'Protection is the internal job — a body of law for what the running system may do to its own objects. Security is the external war — guarding resources against the five violations. The unit’s first split, and the reason it has three seats instead of one.' },
      { term: 'domain', def: 'A set of object-and-rights pairs; a process runs inside one and switches when the protection policy says so. The UNIX domain carries the uid, gid and pid identity, and it includes the open files — chapter 2’s identity returning as an address in the matrix.' },
      { term: 'access matrix', def: 'The one table of the protection seat: rows the domains, columns the objects, cells the rights. Our roster runs 4 domains against 5 objects — 20 cells, 14 of them non-empty.' },
      { term: 'ACL (the column reading)', def: 'Access control list — read the matrix by object: the column lists which domains hold which rights on that object. The roster’s columns count 4, 4, 2, 2 and 2, totalling the same fourteen the rows count.' },
      { term: 'capability list (the row reading)', def: 'Read the matrix by domain: the row lists the rights a domain holds, and the right itself is the token — unforgeable and delegable in capability systems. The roster’s rows count 3, 3, 4 and 4.' },
      { term: 'the portals (copy and switch)', def: 'copy(right, from Di to Dj) is legal only when transfer sits in the (Di, Dj) cell; switch(Di to Dj) only when switch sits there. A switch is a capability-list rebind — zero hardware crossings, policy moving a process between rows without touching the rings.' },
      { term: 'stack canary', def: 'A random value planted below the saved return address and checked on return, so a smashed return cannot be used without reproducing it — a 64-bit canary makes the reproduction a blind guess among $2^{64}$ values.' },
      { term: 'salt', def: 'Random bits mixed into a password hash so that equal passwords hash differently; a 16-bit salt gives 65,536 variants per password, which multiplies a three-hash dictionary attack by 196,608.' },
      { term: 'PAM control flags', def: 'required keeps counting — a failure is noted and the stack runs on, the verdict accumulating; requisite stops the count — a failure aborts, and nothing after it executes. The pinned stack: three required modules that pass, one requisite that fails fast after all four executed.' },
      { term: 'the type ladder', def: 'Type 0, the firmware partition — IBM LPAR, Oracle LDOM, dedicated resources, creation failing if the vCPUs are not free. Type 1, the bare-metal hypervisor — Xen, Hyper-V, KVM, vSphere/ESXi, the OSes running inside the VMs. Type 2, the hosted hypervisor — VirtualBox, VMware Workstation and Fusion, Parallels, riding a host OS.' },
      { term: 'the container fence', def: 'Namespaces give the isolated views (pid, net, mnt, uts, ipc, user); cgroups give the resource ceilings (CPU, memory, IO). The container is a fenced process, not a machine — it shares the host kernel, so there is no guest kernel to boot.' },
    ],
  },
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  {
    kind: 'para',
    text: 'A unit map is honest only if its edges are real — every arrow must carry a specific fact the next node could not have worked without. The chapter’s map is not one chain but three lines, because the unit is three seats rather than one story: the protection line, from the ring ladder through the domain to the matrix, its two readings, the portals and revocation; the security line, from the five violations through the threats to the smash, the salt and the PAM stack; and the virtualization line, from trap-and-emulate through the type ladder and the overcommit ledger to the container fence and the layer walk. On those lines sit the four bridges from the earlier chapters — chapter 1’s mode bit feeding the ring ladder, chapter 2’s uid feeding the domain, chapter 6’s page tables feeding the guest’s shadow tables, chapter 8’s /etc feeding the shadow file. Walk each line once, aloud, and the unit’s order stops being a syllabus accident and becomes a proof’s order.',
  },
  {
    kind: 'figure',
    caption: 'The concept map: three lines through the unit with every edge named. The protection line runs ring ladder → domain → matrix → the two readings → the portals → revocation; the security line runs the five violations → program threats → the smash → the salt → the PAM stack; the virtualization line runs trap-and-emulate → the type ladder → the overcommit ledger → the container fence → the layer walk. The four chapter bridges are tagged in amber — ch.1’s mode bit, ch.2’s uid, ch.6’s page tables, ch.8’s /etc — and the bloodlines run beneath all three lines.',
    svg: os9RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'The protection line, edge by edge. Chapter 1’s dual-mode bit becomes the ring ladder: four rings defined, two used, kernel at 0 and user at 3, and every crossing a gate — the syscall instruction, traps and interrupts shifting execution into the predefined guarded path of the higher ring. The ring ladder feeds the domain, because a process needs an identity before it needs a cage: chapter 2’s uid, gid and pid return as the name of the set of object-and-rights pairs the process runs inside. The domain feeds the matrix, because one process’s pairs are a list but every process’s pairs are a table — and the matrix feeds its two readings, the column the ACL and the row the capability, both counting the same fourteen non-empty cells. The readings feed the portals: rights move between rows only where the transfer marker sits, processes move between rows only where the switch marker sits — and the portals feed revocation, where the column edits once and the row chases every holder, worst case all 14 cells, back-pointers the patch that drops the chase to a single entry.',
  },
  {
    kind: 'para',
    text: 'The security line, edge by edge. The five violations open the war — reading, modification, destruction, use, blocking — and the program threats cash them: the trojan does more than it says, the trap leaves the undocumented shortcut, the spoofer eats passwords at a fake prompt, the overflow writes past the end, the virus attaches and the worm walks. The threats feed the smash, because the buffer overflow is the threat with geometry: offset 72, span 80, the saved frame pointer and the return address both inside the sixteen bytes past the end. The smash feeds the salt, because the defense’s answer to guessable credentials is arithmetic — 65,536 variants per password, a 196,608× multiplier on the dictionary attack — and chapter 8’s /etc feeds this node directly, for the hash the salt protects lives in /etc/shadow, nine fields deep and root-readable only. The salt feeds the PAM stack, because login is where the verdicts are counted: three required modules accumulating passes, one requisite failing fast after all four executed. The cryptography clause of this line belongs to the Cybersecurity book by declared contract — the census is ours, the theory is the neighbour’s.',
  },
  {
    kind: 'para',
    text: 'The virtualization line, edge by edge. Trap-and-emulate is the building block: the guest’s privileged instruction traps to the VMM, which emulates it — with the x86 honesty that popf does not trap in user mode, so the pure building block failed until binary translation rewrote the guest’s privileged instructions in 1998, and Intel VT-x and AMD-V later made the traps real again. Chapter 6’s page tables feed this same node, one level up: the memory the guest believes it owns is the host’s memory, presented through the guest’s shadow tables. The building block feeds the type ladder — firmware, bare metal, hosted, each rung a price — and the ladder feeds the overcommit ledger, because the guests a hypervisor stacks are the reason 24 GB can be configured against 16 GB at ratio 1.5, with the 4-GB dedup saving the honest lever. The ledger feeds the fence: the container gives no machine at all, only namespaces for the views and cgroups for the ceilings, no guest kernel to boot. And the fence feeds the layer walk, where reads walk the 5-layer image top-down and writes copy up into the fresh 6th, copy-on-write, the image staying immutable.',
  },
  {
    kind: 'para',
    text: 'Now read the map backward, because the backward reading is the one examinations test. You cannot price the container’s lighter fence honestly without the VM whose isolation it trades away — 9.3’s two nodes are one bill. You cannot walk the PAM stack without the shadow file its modules read, and you cannot price the shadow file without the salt that makes its hashes worth storing — 9.2’s line is a single supply chain. You cannot fill the matrix without the domains that name its rows, and you cannot bind a domain without the rings that make some instructions simply unavailable — 9.1’s line runs from hardware up to policy. And you cannot draw any of the three lines without the earlier chapters feeding them: the map’s honesty is that its left edge is the whole book. Every seat is the previous seat’s unfinished sentence — and the unit is the book’s own unfinished sentence, which chapter 10 finishes.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled',
    steps: [
      'Take 9.1’s flagship whole: the 4×5 roster — four domains (D1 the build service, D2 the billing service, D3 the night auditor, D4 the on-call engineer) over five objects (ledger.txt, rates.txt, invoice.txt, the tape drive, the log stream) — 20 cells, 14 non-empty; the ACL columns count 4, 4, 2, 2, 2, the capability rows 3, 3, 4, 4, the same fourteen two ways; and the gate walk: a ring-3 process issuing 4 syscalls and taking 1 timer interrupt crosses 5 gates — 4 syscall gates plus 1 trap gate.',
      'So, recall 9.2’s pair of arithmetics: the smash — a 64-byte buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that, offset 72, and an 80-byte span that smashes both; the canary pricing the blind guess at $2^{64}$; the salt — 65,536 variants per password, the dictionary multiplier 196,608 = 3 × 65,536 — with the practice census behind it: passwd seven fields, shadow nine, the PAM stack three required and one requisite.',
      'Now, recall 9.3’s ledger: 24 GB configured on a 16-GB host — ratio 1.5 — with 25% of each guest’s resident memory identical, the shared pages kept once for a 4-GB saving; the type-2 round trip at 4 crossings; the 5-layer image with the 6th copy-on-write layer; and the fence — namespaces plus cgroups, no guest kernel to boot.',
      'Check every number against the pin table, not against memory: the censuses above are quoted, not paraphrased, because the engine verified them before a word of prose was written — and a recalled census that drifts by one cell or one byte is a wrong census.',
      'Hence the unit in one breath: the law for what may touch what, the war over what gets touched anyway, and the machine that manages machines — three seats, one boundary, and every flagship sayable cold.',
    ],
    answer: 'Three flagships restated exactly — 14 of 20 with both readings and the 5-gate walk; offset 72, span 80, the $2^{64}$ canary, 65,536 variants and the 196,608× multiplier; 24 GB on 16 GB at ratio 1.5 with the 4-GB saving, 4 crossings, 5 layers plus the 6th.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where any fact sits',
    text: 'When a fact from this unit surprises you — in a lecture, a manual, or a production incident — ask which line it lives on. A rule about who may touch what? It lives on the protection line: name the domain, the object, the cell, and the reading. A price on an attack or a defense? It lives on the security line: name the threat, the arithmetic, and the mechanism that prices it. A claim about sharing the machine itself? It lives on the virtualization line: name the rung, the crossing, and the fence. The answer tells you which seat owns the repair, which lesson to reread, and — on the examination — which census you are actually being handed.',
  },
]
