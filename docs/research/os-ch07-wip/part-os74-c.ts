import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part C
// (builders for the three solution figures of the exercises + the LAST
// third of the blocks: the ordering cure and the flash honesty, the
// close, the quiz (key V-OS74: [4, 0, 1, 2, 3]) and the exercises.
// Pinned ground: pins-os7.txt §D.)
// =====================================================================

// Solution figure — THE IDEMPOTENT-REPLAY WITNESS (pins-os7.txt §D: the
// replay is IDEMPOTENT — running it twice lands the same state; the
// applied list is (1, inode.size), (1, block 25), (2, free_map.clear),
// (2, block 26)).
function os74IdempotentReplaySvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const opRow = (x: number, y: number, txt: string): string =>
    `<text x="${x}" y="${y}" fill="#65a30d" font-size="10.5" font-weight="600" ${halo}>${txt}</text>`
  const stateBox = (x: number): string =>
    `<rect x="${x}" y="160" width="256" height="68" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>` +
    `<text x="${x + 128}" y="180" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>size 4100 · block 25 = A</text>` +
    `<text x="${x + 128}" y="198" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>bit 26 cleared · block 26 = B</text>` +
    `<text x="${x + 128}" y="216" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="600" ${halo}>tx3 still ignored — C never promised</text>`
  return `<svg viewBox="0 0 660 380" role="img" aria-label="Idempotence: the journal replay run twice lands the same state. Pass one re-applies, in log order, (1) inode.size set to 4100, (1) block 25 set to data A, (2) free_map.clear of 26, (2) block 26 set to data B, leaving size 4100, block 25 equal to A, bit 26 cleared, block 26 equal to B, with tx3 still ignored. Pass two — after a second crash during recovery itself — re-applies the same four absolute writes over their own results: setting 4100 over a field already reading 4100 writes 4100; the state is indistinguishable. The law: a journal of absolute writes is safe to replay any number of times; a journal of deltas, size plus-equals 500, replayed twice on the 4100 file would print 5100 — 500 bytes of fiction." ${font}>
<text x="330" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">idempotence — the replay run twice lands the same state</text>
<rect x="24" y="44" width="288" height="246" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="168" y="64" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">pass 1 — after the first replay</text>
${opRow(40, 90, 're-apply (1) inode.size ← 4100')}
${opRow(40, 108, 're-apply (1) block 25 ← data A')}
${opRow(40, 126, 're-apply (2) free_map.clear(26)')}
${opRow(40, 144, 're-apply (2) block 26 ← data B')}
${stateBox(40)}
<text x="330" y="168" text-anchor="middle" fill="#0d9488" font-size="26" font-weight="700">=</text>
<text x="330" y="190" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="600">same state</text>
<rect x="348" y="44" width="288" height="246" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="492" y="64" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">pass 2 — crash again, replay again</text>
${opRow(364, 90, '(1) inode.size ← 4100 — already 4100')}
${opRow(364, 108, '(1) block 25 ← A — already A')}
${opRow(364, 126, '(2) clear bit 26 — already clear')}
${opRow(364, 144, '(2) block 26 ← B — already B')}
${stateBox(364)}
<rect x="24" y="310" width="612" height="54" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="330" y="332" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" ${halo}>the law: absolute writes — size ← 4100 twice is still 4100</text>
<text x="330" y="350" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>a delta journal (size += 500) replayed twice on the 4100 file prints 5100 — 500 bytes of fiction</text>
</svg>`
}

// Solution figure — THE METADATA JOURNAL VS THE FULL-DATA JOURNAL
// (pins-os7.txt §D: the metadata journal (ext4 default) journals only the
// metadata and orders the data writes; the full-data journal (the
// original ext3 mode) journals both at a throughput price).
function os74JournalModesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const box = (x: number, y: number, w: number, h: number, label: string, color: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fef3c7" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  const logBox = (x: number): string =>
    `<rect x="${x}" y="132" width="84" height="52" rx="6" fill="#ea580c"/>` +
    `<text x="${x + 42}" y="154" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">the log</text>` +
    `<text x="${x + 42}" y="170" text-anchor="middle" fill="#ffffff" font-size="9.5">sequential</text>`
  return `<svg viewBox="0 0 660 396" role="img" aria-label="The two journal modes. The metadata journal, ext4’s default: the data bytes go straight to the platter, written once, ordered to flush before the metadata commit; only the bookkeeping rides the log, and is checkpointed to the real structures later — fast, at the price of a payload that may lag. The full-data journal, the original ext3 mode: both the data bytes and the metadata ride the log, and both are checkpointed to the real structures later — the strongest guarantee, a committed append’s bytes themselves durable, at the price of writing every payload byte twice: once into the log, once at checkpoint." ${font}>
<text x="330" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the two journal modes — what rides the log</text>
<rect x="24" y="44" width="300" height="300" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="174" y="66" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">the metadata journal</text>
<text x="174" y="84" text-anchor="middle" fill="#ea580c" font-size="11" font-weight="700">ext4’s default</text>
${box(40, 100, 120, 34, 'the data bytes', '#16a34a')}
${box(40, 180, 120, 34, 'the metadata', '#d97706')}
${logBox(224)}
<polyline points="160,117 196,117 196,246" fill="none" stroke="#16a34a" stroke-width="1.6"/>${head(196, 252, 0, 1, '#16a34a')}
<text x="202" y="212" fill="#16a34a" font-size="9.5" font-weight="600" ${halo}>direct — written once</text>
<line x1="168" y1="206" x2="216" y2="190" stroke="#d97706" stroke-width="1.6"/>${head(224, 186, 1, -0.4, '#d97706')}
<text x="196" y="178" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="266" y1="188" x2="266" y2="244" stroke="#d97706" stroke-width="1.6"/>${head(266, 250, 0, 1, '#d97706')}
<text x="272" y="222" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>checkpoint</text>
${box(64, 252, 216, 34, 'the real structures on the platter', '#0d9488')}
<text x="174" y="308" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" ${halo}>price: data written once — the fast default</text>
<text x="174" y="326" text-anchor="middle" fill="#65a30d" font-size="10" ${halo}>the payload flushes before the metadata commit</text>
<rect x="336" y="44" width="300" height="300" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
<text x="486" y="66" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">the full-data journal</text>
<text x="486" y="84" text-anchor="middle" fill="#ea580c" font-size="11" font-weight="700">the original ext3 mode</text>
${box(352, 100, 120, 34, 'the data bytes', '#16a34a')}
${box(352, 180, 120, 34, 'the metadata', '#d97706')}
${logBox(536)}
<line x1="472" y1="117" x2="528" y2="146" stroke="#d97706" stroke-width="1.6"/>${head(536, 150, 1, -0.35, '#d97706')}
<text x="496" y="126" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="472" y1="197" x2="528" y2="180" stroke="#d97706" stroke-width="1.6"/>${head(536, 177, 1, 0.3, '#d97706')}
<text x="496" y="214" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>journaled</text>
<line x1="578" y1="188" x2="578" y2="244" stroke="#d97706" stroke-width="1.6"/>${head(578, 250, 0, 1, '#d97706')}
<text x="584" y="222" fill="#d97706" font-size="9.5" font-weight="600" ${halo}>checkpoint</text>
${box(376, 252, 216, 34, 'the real structures on the platter', '#0d9488')}
<text x="486" y="308" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" ${halo}>price: every payload byte written twice</text>
<text x="486" y="326" text-anchor="middle" fill="#65a30d" font-size="10" ${halo}>into the log first, then the true home at checkpoint</text>
<text x="330" y="380" text-anchor="middle" fill="#0f766e" font-size="11" ${halo}>both keep the books crash-consistent; they differ in whether the payload rides the log too</text>
</svg>`
}

// Solution figure — THE FSCK WALK VS THE JOURNAL REPLAY (pins-os7.txt §D:
// fsck walks the whole disk on boot — SLOW, minutes on big disks, run on
// EVERY crash; the journal cures the cure).
function os74TimeLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const cells: string[] = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      cells.push(`<rect x="${60 + c * 30}" y="${82 + r * 24}" width="24" height="18" fill="none" stroke="#5eead4" stroke-width="1"/>`)
    }
  }
  return `<svg viewBox="0 0 660 360" role="img" aria-label="The recovery time ledger. The fsck cure: on boot, walk the whole disk — every inode, every directory entry, every block of the free map — a sweeping pass across the entire volume grid that takes minutes on big disks and hours on terabyte-scale volumes, and it pays on every crash, whatever the damage; its cost scales with the volume, and it audits the books, not the payloads, so content lies pass it. The journal cure: read the small reserved log, check the commit flags, re-apply at most the un-checkpointed committed operations — seconds of work; its cost scales with the crash’s unfinished work, not with the disk. The walk bills the volume; the replay bills only the crash." ${font}>
<text x="330" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the recovery ledger — the whole-volume walk vs the log replay</text>
<rect x="24" y="44" width="300" height="270" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
<text x="174" y="66" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">the fsck cure — walk everything</text>
${cells.join('')}
<path d="M 62 91 H 258 V 109 H 62 V 127 H 258 V 145 H 62 V 163 H 250" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6,4"/>${head(258, 163, 1, 0, '#d97706')}
<text x="174" y="192" text-anchor="middle" fill="#65a30d" font-size="10" font-weight="600" ${halo}>read every inode, every block, every map bit</text>
<text x="174" y="216" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>minutes on big disks — hours on terabytes</text>
<text x="174" y="236" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>charged on EVERY crash, however small the damage</text>
<text x="174" y="260" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>cost scales with the VOLUME</text>
<text x="174" y="284" text-anchor="middle" fill="#65a30d" font-size="10" ${halo}>and it audits the books — content lies pass it</text>
<rect x="336" y="44" width="300" height="270" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="486" y="66" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">the journal cure — read the ledger</text>
<rect x="356" y="88" width="240" height="26" rx="4" fill="#fef3c7" stroke="#ea580c" stroke-width="1.5"/>
<text x="476" y="105" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" ${halo}>the log — a small reserved area</text>
<line x1="406" y1="118" x2="406" y2="140" stroke="#ea580c" stroke-width="1.6"/>${head(406, 148, 0, 1, '#ea580c')}
<line x1="476" y1="118" x2="476" y2="140" stroke="#ea580c" stroke-width="1.6"/>${head(476, 148, 0, 1, '#ea580c')}
<line x1="546" y1="118" x2="546" y2="140" stroke="#ea580c" stroke-width="1.6"/>${head(546, 148, 0, 1, '#ea580c')}
<rect x="356" y="152" width="240" height="30" rx="4" fill="none" stroke="#0d9488" stroke-width="1.4"/>
<text x="476" y="171" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>the real structures — the committed few</text>
<text x="486" y="212" text-anchor="middle" fill="#65a30d" font-size="10.5" font-weight="600" ${halo}>scan the small log, re-apply the committed</text>
<text x="486" y="236" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" ${halo}>seconds, not minutes — sized by the crash</text>
<text x="486" y="260" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>cost scales with the UNFINISHED WORK</text>
<text x="486" y="284" text-anchor="middle" fill="#65a30d" font-size="10" ${halo}>the log is the only thing it must read</text>
<text x="330" y="340" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="600" ${halo}>the walk bills the volume; the replay bills only the crash — the asymmetry is why the journal won</text>
</svg>`
}

// =====================================================================
// Seat 7.4 — last third: the ordering cure, the flash honesty, the close,
// the quiz and the exercises.
// =====================================================================

export const blocks74c: Block[] = [
  {
    kind: 'heading',
    text: 'The ordering cure and the flash honesty',
  },
  {
    kind: 'para',
    text: 'Before the journal takes its bow, two honest footnotes — what still helps when there is no journal, and the thing that quietly undermines every clever order. First the ordering cure: even without a journal, the order of the two writes is not neutral. Recall the two lies. The orphan (payload first, size stale — paid for, invisible) wastes space quietly. The garbage claim (size first, payload stale) serves falsehood to every reader, and no bookkeeping audit can even see it. So write the recorder last. The size field is the structure that makes new bytes visible; if the visibility update is the final write of the pair, then every crash leaves either a fully visible truth or a fully invisible orphan — never a visible lie. For the common append, the rule reads metadata-after-data: payload first, size last, and the crash’s damage is the recoverable kind.',
  },
  {
    kind: 'para',
    text: 'Notice exactly what ordering does not do: it does not make the pair atomic, and it does not shrink the window — it only chooses the failure mode. The chance of a crash between the two writes is unchanged; what changes is the damage. Ordering converts the intolerable lie into the tolerable waste — a real cure, and a weak one, which is precisely why the journal, which actually removes the visible break, had to be invented. And the banked extract records the counter-case honestly: some systems write space-allocating metadata synchronously, before the data — because in an indexed file the data blocks have no knowledge of one another, and losing the only map that binds them orphans the file beyond reconstruction. Order is an operation-by-operation judgement about which loss hurts less; the journal is a single rule that survives every ordering’s crash. That is the difference between a precaution and a protocol.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The flush barrier priced.',
    steps: [
      'Take the append one level down: the kernel issues the payload write and the metadata write to the device — and a modern device holds completed writes in its own volatile cache and reports success immediately. Written has not meant on the medium for a long time.',
      'So, on a hard disk the kernel could at least reason about the order of platter arrivals. On flash there is no such comfort: the SSD’s controller runs a flash translation layer, because NAND pages cannot be overwritten in place — logical blocks are remapped to fresh physical pages constantly, and wear levelling moves data around to spread the erase wear.',
      'Now, the consequence: the FTL reorders writes internally as a matter of course, so the kernel’s careful payload-before-size order is not the medium’s order at all. Two writes issued in sequence may reach the medium in either order, or only one of them, and nothing in the device’s normal operation tells the kernel which.',
      'Now, the one lever that still works: the flush command — the ATA/SCSI barrier, demanded from user code by the fsync system call — tells the device that everything before this point must reach the medium before anything after it. It is the only true barrier in the stack.',
      'Check the price honestly: the flush waits for the medium — the volatile cache must drain, the FTL must commit its mapping — so durability is paid in one round trip of latency at every barrier. That is the fsync honesty: the price is not negotiable; only how often you pay it is.',
      'Hence the finished recipe: the journal makes the multi-write append atomic in the face of crashes; the flush makes the device’s internal reordering irrelevant at the boundaries that matter. Journal for atomicity, barrier for honesty — together they close 7.3’s window.',
    ],
    answer:
      'The device’s volatile cache and the FTL’s wear-levelling remapping break kernel-level ordering; the flush command — fsync at the system-call level — is the only true barrier, draining everything before it to the medium. Durability is priced at one round trip per barrier, and only the frequency of paying is negotiable.',
  },
  {
    kind: 'para',
    text: 'One device-level footnote, banked from the extract: some NVM devices carry a battery or a supercapacitor precisely so that a power loss still leaves the device time to drain its internal buffers to the medium — hardware admitting that the volatile cache is the weak link. Even that precaution, the extract is honest enough to add, does not protect against corruption from a crash; the barrier and the journal remain the software’s answers, because the device that buffers your writes can still be interrupted mid-buffer.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Ordering is probability, the journal is promise, the flush is the barrier',
    text: 'Three tools, routinely confused. Ordering the writes lowers the damage of a crash without lowering its chance. The journal makes the outcome lawful regardless of chance. The flush is the only instruction the device must obey about its own internal reordering. A durable file system needs all three, for three different reasons.',
  },
  {
    kind: 'heading',
    text: 'The close: durability, priced and paid',
  },
  {
    kind: 'para',
    text: 'Run the lesson’s ledger once more, end to end. The crash window: one append is two writes — payload and bookkeeping — and the disk sells no all-or-nothing pair, so the two orders crash into the orphan and the garbage claim respectively. The old cure: the boot-time whole-disk walk — honest, blind to content, minutes on big disks, and paid on every crash. The journal: write the intent, write the commit record, checkpoint later; on reboot, re-apply the committed and ignore the unsigned — our three-transaction ledger replaying to size 4100, A and B durable, C never promised, and the replay idempotent because the log stores absolute writes. The census: the metadata journal by default, the full-data journal for the strongest guarantee at twice the data writes. The footnotes: write the recorder last when there is no journal — and trust no device ordering, because the wear-levelling FTL reorders everything internally and the flush command is the only true barrier.',
  },
  {
    kind: 'para',
    text: 'Notice what has happened to 7.3’s window. Write-back may stay lazy, because laziness is no longer dangerous: the journal guarantees that whatever the crash interrupts, the visible state after the reboot is exactly the state of the last commit — no half-append ever shows, no orphan is ever visible, no garbage claim is ever served. The speed of write-back and the honesty of write-through, bought for the price of one sequential log write per transaction and one barrier at the boundary. That trade — what to journal, when to flush, how to order the payload against the books — is not an academic exercise; it is the daily craft of the Linux file system, and Chapter 8, The Linux Practice Pole, walks the real ext4 implementation across exactly this ground: the real journal area, the real commit blocks, the ordering a production kernel actually ships.',
  },
  {
    kind: 'para',
    text: 'For the examination lines, this seat is a repeat mark with numerical answers. Given a journal and its commit flags, the walk is mechanical: re-apply the committed in log order, ignore the rest, and read the final state off the applied list — our ledger ends at size 4100 with A in block 25, the bit at 26 cleared, and B in block 26. The idempotence question (why the replay may run twice; why the log stores absolute writes and never deltas) and the mode census (ext4’s ordered metadata default versus ext3’s original full-data mode and its throughput price) round out the trio the examiners return to, term after term.',
  },
  {
    kind: 'formula',
    name: 'The recovery-cost asymmetry',
    latex: 'T_{\\text{fsck}} \\;\\propto\\; \\text{volume size} \\qquad\\qquad T_{\\text{journal replay}} \\;\\propto\\; \\text{the crash’s unfinished work}',
    note: 'The whole-volume walk bills the disk; the replay bills only the interruption — which is why the journal displaced fsck as the default cure.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The repeat marks',
    text: 'Four questions return on GATE CSE and UGC NET lines: which of the two lies does each write-order leave; what survives a replay given the commit flags; why the log stores absolute writes (the idempotence law); and which journal mode journals what, at which price, under which name. The replay especially, with a small log and a numerical final size, is the repeat mark of the seat.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Lesson 7.1 taught that appending a record is not one write. Which census of the structures an append touches — and of what a crash between their writes can leave — is the honest one?',
        options: [
          'An append touches one structure only — the data block; the size and the free map are read, never written.',
          'An append touches the data block and the directory entry holding the file’s name; a crash between the writes leaves a name pointing at garbage.',
          'An append touches the inode’s size and the journal’s commit record; the data write itself is optional, because the log already holds the bytes.',
          'An append touches the free map and the directory entry; the data block is written much later, at checkpoint time.',
          'An append touches two camps — the payload (the data block) and the bookkeeping (the inode’s size, plus the free-map bit when a fresh block is claimed); a crash between the writes leaves either an orphaned block, paid for and invisible, or a size claiming bytes that were never stored.',
        ],
        answer: 4,
        explain:
          'Option 4 is the crash-consistency witness: the payload write puts the bytes in the data block, the bookkeeping write updates the inode’s size (and clears the free-map bit for a freshly claimed block), and a crash between the two leaves one of two lies — the orphan (data written, size stale) or the garbage claim (size updated, data stale). Option 0 forgets the bookkeeping: the size must grow and a claimed block must leave the free map, or the books stop matching the platter. Option 1 misplaces the metadata: appending never touches the directory — 7.1’s name-inode split means the directory holds only names, and it is the inode’s size field a crash can strand. Option 2 inverts the design: the journal is the cure for the window, not one of the structures inside it, and the data write is exactly what the bookkeeping must agree with — the log records writes, it does not replace them. Option 3 repeats the directory mistake and drops the payload entirely: the data block is the point of the operation, and nothing defers it to checkpoint except the journal’s own lazy copy of it — a second write, not a delayed first one.',
      },
      {
        q: 'A file system without a journal writes an append’s payload first and its metadata second. The crash lands squarely between the two writes. What does the volume hold when the machine reboots?',
        options: [
          'The payload is on the platter but the size was never updated — the block is orphaned: paid for, invisible, and if the free-map bit cleared, leaked space until someone walks the whole disk.',
          'The size is updated but the payload was never written — the file claims garbage, serving stale bytes at the new offsets.',
          'Neither write survives — the disk detects the interrupted pair and rolls both back to the pre-append state.',
          'Both writes complete — the device holds the pair in its write buffer and finishes them from battery power after the loss.',
          'The journal replays the pair — the log’s copy of the metadata makes the append whole again on boot.',
        ],
        answer: 0,
        explain:
          'Option 0 is the data-first order’s honest crash: the payload landed in the data block, but the size never moved, so no reader can be directed to the new bytes — the orphaned block, paid for and invisible; with the free-map bit cleared the space is outright leaked, and only a full-disk audit finds it. Option 1 describes the other order’s failure: metadata-before-data crashes into the garbage claim, while the question’s order writes the payload first, so the orphan is what remains. Option 2 invents a transactional disk: no device detects or rolls back interrupted pairs — bytes already received persist, which is precisely why the window is dangerous. Option 3 confuses the rare battery-backed device, which may drain its buffers on power loss, with a guarantee of paired completion — and even those devices, the banked extract notes, do not protect against crash corruption; a write buffer is not a promise about pairs. Option 4 summons a journal the scenario does not have — without a log there is nothing to replay, which is the whole reason this crash leaves a lie at all.',
      },
      {
        q: 'Our journal after the crash holds: tx1 (inode.size ← 4100; block 25 ← data A) with a commit record; tx2 (free_map.clear(26); block 26 ← data B) with a commit record; tx3 (inode.size ← 4600; block 30 ← data C) with no commit record. What does the reboot replay leave on the volume?',
        options: [
          'All three transactions re-applied — a replay applies everything found in the log, committed or not.',
          'tx1 and tx2 re-applied — size 4100, block 25 = A, bit 26 cleared, block 26 = B — and tx3 ignored: its two operations were never promised.',
          'Only tx1 re-applied — the replay stops at the last fully checkpointed transaction and treats everything after it as untrusted.',
          'tx3 actively undone — the replay deletes block 30’s contents and restores the old size before returning the volume to service.',
          'Nothing re-applied — the replay distrusts the log after a crash and defers instead to a full fsck walk.',
        ],
        answer: 1,
        explain:
          'Option 1 is the walk: the commit record is the promise, so the replay re-applies tx1’s two operations and tx2’s two operations, in log order — the applied list reads (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B — and tx3, unsigned, is skipped: block 30 is never written and the size stays 4100. Option 0 would publish half-appends: applying uncommitted work is exactly the lie journaling exists to prevent — an unsigned transaction was never promised to any caller. Option 2 misunderstands what the replay trusts: it is the log, not the checkpoint state, that carries the truth, and a committed transaction is re-applied whether or not its checkpoint had even begun — that is the redo in redo log. Option 3 overworks the ignore: the replay does not un-write tx3’s racing bytes — the visibility gate makes that unnecessary, because the size 4100 leaves any such bytes beyond the file’s reach, unreachable and harmless until overwritten. Option 4 inverts the history: the journal was built precisely so that recovery would stop being a whole-volume audit — the log is the one trusted record, and reading it is the recovery.',
      },
      {
        q: 'A machine crashes during the recovery replay itself, and after the second reboot the replay runs a second time. Why does the volume still land in the same state?',
        options: [
          'The replay remembers what it already applied in an on-disk bitmap, so the second run skips the finished operations.',
          'The second run finds the log empty — the first replay erases each transaction as it applies it, before any crash can interrupt.',
          'Every journaled operation is an absolute write (inode.size ← 4100), so re-applying it over its own result changes nothing — the redo is idempotent by construction.',
          'The replay compares each block’s current content with the intended value and skips the writes that already match, using a per-transaction checksum.',
          'Metadata writes are atomic at the device level on all modern disks, so repeated application of them cannot corrupt anything.',
        ],
        answer: 2,
        explain:
          'Option 2 is the idempotence law: assignment repeated is assignment — writing 4100 over a field already reading 4100, or data A over a block already holding A, lands exactly where it was, so the second pass re-applies the same four operations to the same results, and so would the third. Note this is a requirement on the journal’s grammar, not a cleverness in the replayer. Option 0 invents persistent memory the design refuses to depend on — no bitmap is assumed to survive crashes; the power of the scheme is that it needs none. Option 1 is a half-truth told wrong: the log is truncated only after a transaction is fully checkpointed, and a crash mid-replay absolutely can leave committed entries to walk again — which is safe because of idempotence, not because the log was emptied first. Option 3 describes a content-diffing replayer no real implementation needs — the guarantee comes from the absolute form of the operations, not from comparisons made at replay time. Option 4 is false twice over: metadata writes are ordinary block writes with no special atomicity, and even single-block atomicity would not make repeated logical operations safe — only the absolute-value form does.',
      },
      {
        q: 'Which pairing of journal mode to its named home — and to the price it pays — is the honest one?',
        options: [
          'ext4’s default journals data and metadata together — the full-data mode — buying the strongest guarantee at half the throughput.',
          'The original ext3 mode journaled metadata only; ext4’s default extended the log to carry both camps.',
          'NTFS abandoned journaling and relies on an enhanced boot-time consistency walk instead.',
          'ext4’s default journals only the metadata and orders the data writes; the full-data mode was the original ext3 mode, and its price is that every payload byte is written twice — once into the log, once at checkpoint.',
          'The full-data journal is the faster of the two, because writing the sequential log is cheaper than writing the platter randomly.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census: ext4’s default is the metadata journal — the bookkeeping rides the log while the payload writes to the platter under the ordering rule that it flushes before the metadata commit; the original ext3 mode was the full-data journal, and its honest price is the doubling: every payload byte is written once into the log and once at checkpoint. Option 0 swaps the homes — it is ext3 that began with full-data and ext4 that made ordered metadata the default. Option 1 inverts the lineage the same way: the original ext3 mode was the stronger one, and ext4’s default narrowed what rides the log to the bookkeeping. Option 2 misnames NTFS: it is a card-carrying journaling file system, part of the log-based lineage the census counts alongside ext3, ext4, Veritas and Solaris’s UFS. Option 4 tells a half-truth and then misreads it: sequential log writes are indeed cheap — that is the journal’s side benefit for metadata — but the full-data mode pays the payload twice regardless, once into that log and once to its true home, so its throughput is lower, not higher.',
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
            q: 'State the journaling discipline’s three steps in order, and say exactly when the system call is allowed to return success to the application.',
            solution: [
              'Take the discipline as a numbered walk: journal first, promise second, tidy third.',
              'So, step one — write the intent: compose the transaction, every write of the logical operation as absolute values, and record it in the log area; no real structure is touched yet.',
              'Now, step two — write the commit record: the signature that makes the transaction a promise; the moment this record is durable, the operation is guaranteed to survive any crash.',
              'Now, step three — checkpoint, later: apply the logged writes to the real structures in the background, then free the log space.',
              'Check the return: the system call may report success only after step two — the commit record is the promise the caller is being told about; the checkpoint is the kernel’s private business, done at its leisure.',
              'Hence the order is the whole law — journal-then-apply, promise-then-move — and the redo in between is idempotent, so a crash at any step is simply re-run.',
            ],
            answer:
              'Write the intent to the log, write the commit record — only now may the call return success — then checkpoint the real structures later and free the log space.',
          },
          {
            q: 'Walk both orders of the crash window for one append, name the lie each leaves, and explain which lie is the lesser one and why.',
            solution: [
              'Take ledger.dat at 4100 bytes and record C, a 500-byte append (4600 − 4100) bound for block 30: the pair is the payload write block 30 ← data C and the bookkeeping write inode.size ← 4600.',
              'So, order A — payload first: the block holds C, the crash lands before the size write, and the size still reads 4100, so nothing reaches block 30. Outcome (i), the orphaned block: paid for, invisible; if the free-map bit cleared, the space is leaked until a whole-disk walk finds it.',
              'Now, order B — bookkeeping first: the size reads 4600, the crash kills the payload write, and block 30 still holds its old bytes; every read of bytes 4100..4599 returns stale content. Outcome (ii), the file claims garbage.',
              'Check the comparison: the orphan wastes space quietly; the garbage claim serves lies to readers with the books in perfect internal agreement — and a bookkeeping audit cannot even see it, because the size, the pointers and the free map all match.',
              'Hence the ordering cure: write the recorder last — metadata-after-data for the common append — converting the intolerable visible lie into the tolerable invisible waste.',
            ],
            answer:
              'Payload-first crashes into the orphan (data written, size stale at 4100 — paid for, invisible); bookkeeping-first crashes into the garbage claim (size 4600 over stale bytes); the orphan is lesser because wasted space is recoverable, while served lies are invisible even to an audit.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A fresh volume reboots after a crash. Its journal holds three transactions: tx1 (inode.size ← 2400; block 12 ← data P) — commit record present; tx2 (free_map.clear(14); block 14 ← data Q) — no commit record; tx3 (inode.size ← 2900; block 22 ← data R) — commit record present. What does the replay apply, in what order, and what is the file’s final size?',
            solution: [
              'Take the flags first, not the numbers: the commit record is the promise, and only promised work is re-applied.',
              'So, tx1 is signed — re-apply both operations: inode.size ← 2400, then block 12 ← data P.',
              'Now, tx2 has no commit record — ignore it entirely: bit 14 is never cleared and block 14 is never written; any racing bytes of Q sit unreferenced and unreachable.',
              'Now, tx3 is signed — re-apply both operations: inode.size ← 2900, then block 22 ← data R.',
              'Check the applied list in log order: (1) inode.size ← 2400; (1) block 12 ← P; (3) inode.size ← 2900; (3) block 22 ← R — the hole where tx2 sat is skipped, and the walk continues past it.',
              'Hence the final state: size 2900, P durable in block 12, R durable in block 22, block 14 untouched — Q was never promised, so Q never happened; if the writer still wants Q, it simply re-issues the append.',
            ],
            answer:
              'Applied in log order: (1) inode.size ← 2400, (1) block 12 ← P, (3) inode.size ← 2900, (3) block 22 ← R; tx2 ignored — final size 2900, block 14 never claimed, Q never promised.',
          },
          {
            q: 'Run our journal’s replay a second time — the machine crashed during recovery itself — and prove the state does not move. Then say what a journal of deltas would have printed instead, and why the law forbids them.',
            solution: [
              'Take the applied list of pass one: (1) inode.size ← 4100; (1) block 25 ← data A; (2) free_map.clear(26); (2) block 26 ← data B — with tx3 ignored and the size at 4100.',
              'So, run pass two over the same log: the commit flags have not changed, so the same four operations are re-applied in the same order.',
              'Now, watch each operation land on its own result: inode.size ← 4100 over a field already reading 4100 writes 4100; block 25 ← A over a block already holding A writes A; the bit at 26 is cleared though already clear; block 26 ← B writes B again.',
              'Check the outcome: the state after pass two is indistinguishable from the state after pass one — size 4100, A in block 25, bit 26 clear, B in block 26, C still never promised. That is idempotence.',
              'Now, the delta counter-example: had record C’s append been committed and journaled as a delta — size += 500 — one replay would land honestly at 4600, and a second replay would print 5100, a file claiming 500 bytes nobody stored.',
              'Hence the law: the journal records states as absolute writes, never deltas — re-application must be indistinguishable from application, or recovery itself becomes the corrupter.',
            ],
            answer:
              'Pass two re-applies the same absolute writes over their own results — size 4100, block 25 = A, bit 26 cleared, block 26 = B, identical to pass one; a delta journal (size += 500) would print 5100 on the second pass — the lie the absolute-write law forbids.',
            figures: [
              {
                caption:
                  'Idempotence: pass one re-applies (1) inode.size ← 4100, (1) block 25 ← A, (2) free_map.clear(26), (2) block 26 ← B; pass two re-applies the same absolute writes over their own results — same state, both times.',
                svg: os74IdempotentReplaySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The journaling census, priced: compare the metadata journal and the full-data journal — what rides the log in each, what each guarantees about a committed append after a crash, what each pays, and which named file systems home each mode.',
            solution: [
              'Take the census as a two-row ledger: what is journaled, what is guaranteed, what it costs.',
              'So, the metadata journal — ext4’s default: only the bookkeeping rides the log (sizes, pointers, free-map bits); the payload writes straight to the platter, ordered so that it flushes before the metadata commit.',
              'Now, its guarantee: the structures can never disagree after a crash — a committed append’s books survive and no half-append is ever visible; the payload itself may lag, which is the flush’s business.',
              'Now, the full-data journal — the original ext3 mode: both camps ride the log, payload and bookkeeping alike; a committed append’s bytes themselves are guaranteed durable after the crash.',
              'Check the price: the metadata mode writes the payload once; the full-data mode writes every payload byte twice — once into the sequential log, once at checkpoint to its true home — the throughput price that moved the default.',
              'Hence the trade: buy exactly the guarantee the workload needs — bookkeeping consistency by default; payload durability at double the data writes when the workload truly demands it.',
            ],
            answer:
              'Metadata journal (ext4’s default): bookkeeping rides the log, data ordered ahead of the commit and written once — the books never lie. Full-data journal (the original ext3 mode): the payload rides the log too, guaranteed durable after a crash — at the price of writing every payload byte twice.',
            figures: [
              {
                caption:
                  'The two journal modes: the metadata journal sends the data straight to the platter (written once, ordered before the commit) while only the bookkeeping rides the log; the full-data journal sends both camps through the log — every payload byte written twice.',
                svg: os74JournalModesSvg(),
              },
            ],
          },
          {
            q: 'Price the recovery: a crash interrupts one 500-byte append on a volume of millions of blocks. Compare what fsck must read with what the journal replay must read, state how each cost scales, and say why the industry moved.',
            solution: [
              'Take the two recoveries side by side: the audit versus the ledger.',
              'So, fsck’s program: on boot, walk the whole disk — every inode, every directory entry, every block of the free map — comparing claims, fixing orphans and lies. It must read everything because it knows nothing: the damage could be anywhere.',
              'Now, the journal replay’s program: read the log — a small, reserved, sequential area — check the commit flags, re-apply the un-checkpointed committed operations, ignore the unsigned ones. On our ledger: four absolute writes and one ignored transaction.',
              'Check the scaling honestly: the fsck walk bills the volume — minutes on big disks, and on terabyte-scale volumes the banked extract is blunt: hours of clock time — charged on every crash, whatever the damage. The replay bills only the crash’s unfinished work — seconds, proportional to the live log, never to the disk.',
              'Hence the verdict: recovery cost proportional to the damage beats recovery cost proportional to the empire — which is why the journal displaced the boot-time walk as the default cure, and fsck survives as the deep audit of last resort.',
            ],
            answer:
              'fsck reads the whole volume — minutes to hours, charged on every crash; the journal replay reads only its small log and re-applies at most the un-checkpointed committed work — seconds. The asymmetry — cost proportional to damage versus cost proportional to volume size — is why the journal won.',
            figures: [
              {
                caption:
                  'The recovery time ledger: fsck sweeps every inode, block and map bit of the whole volume (minutes on big disks, hours on terabytes, every crash), while the journal replay reads only the small log and re-applies the committed few — seconds.',
                svg: os74TimeLedgerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
