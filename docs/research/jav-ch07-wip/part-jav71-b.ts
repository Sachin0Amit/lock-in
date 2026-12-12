import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE LOST-UPDATE WALK: the tiny timeline. Both desks */
/* read 41, both write 42, the honest 43 struck through, one sign-up  */
/* silently lost.                                                      */
/* ------------------------------------------------------------------ */

function jav71LostSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The tiny lost-update walk. Desk A reads the counter and sees 41; desk B reads and sees 41; desk A adds one and writes 42; desk B adds one and writes the same 42. The counter holds 42 though two sign-ups happened past 41. The honest 43 is struck through — it never arrives. One registration is silently lost.">`)
  parts.push(`<defs><marker id="jav71loArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the tiny lost-update walk — two sign-ups past 41, one lost</text>`)
  parts.push(`<text x="175" y="52" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">Desk A — thread one</text>`)
  parts.push(`<text x="400" y="52" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">the shared counter</text>`)
  parts.push(`<text x="625" y="52" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">Desk B — thread two</text>`)
  parts.push(`<text x="24" y="101" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t1</text>`)
  parts.push(`<rect x="50" y="74" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="175" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">reads count</text>`)
  parts.push(`<text x="175" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">sees 41 — its own register</text>`)
  parts.push(`<line x1="302" y1="99" x2="323" y2="99" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="74" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 41</text>`)
  parts.push(`<text x="400" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">untouched so far</text>`)
  parts.push(`<text x="24" y="165" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t2</text>`)
  parts.push(`<rect x="500" y="138" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="625" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">reads count</text>`)
  parts.push(`<text x="625" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">sees 41 — the same 41</text>`)
  parts.push(`<line x1="498" y1="163" x2="477" y2="163" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="138" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="400" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 41</text>`)
  parts.push(`<text x="400" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">still untouched</text>`)
  parts.push(`<text x="24" y="229" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t3</text>`)
  parts.push(`<rect x="50" y="202" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="175" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">adds 1 · writes 42</text>`)
  parts.push(`<text x="175" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the field becomes 42</text>`)
  parts.push(`<line x1="302" y1="227" x2="323" y2="227" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="202" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 42</text>`)
  parts.push(`<text x="400" y="242" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">A’s write lands</text>`)
  parts.push(`<text x="24" y="293" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">t4</text>`)
  parts.push(`<rect x="500" y="266" width="250" height="50" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="625" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">adds 1 · writes 42</text>`)
  parts.push(`<text x="625" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the SAME 42 — B never saw A’s</text>`)
  parts.push(`<line x1="498" y1="291" x2="477" y2="291" stroke="#64748b" stroke-width="1.0" marker-end="url(#jav71loArrow)"/>`)
  parts.push(`<rect x="325" y="266" width="150" height="50" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">count = 42</text>`)
  parts.push(`<text x="400" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">B’s write lands on 42</text>`)
  parts.push(`<rect x="50" y="334" width="450" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="275" y="357" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">2 sign-ups happened past 41 — the counter holds 42</text>`)
  parts.push(`<text x="275" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">ONE registration is silently lost</text>`)
  parts.push(`<rect x="520" y="334" width="230" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="635" y="361" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#dc2626">the honest 43</text>`)
  parts.push(`<line x1="578" y1="356" x2="692" y2="356" stroke="#dc2626" stroke-width="2.0"/>`)
  parts.push(`<text x="635" y="381" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">never arrives</text>`)
  parts.push(`<rect x="40" y="406" width="720" height="50" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="426" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the lost update is SILENT — no exception, no warning</text>`)
  parts.push(`<text x="400" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">just a wrong number, different from run to run</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks71b: Block[] = [
  {
    kind: 'heading',
    text: 'The lost update — 41, 42, and the 43 that never arrives',
  },
  {
    kind: 'para',
    text: 'Zoom the morning down to one instant. The shared counter currently holds 41 — forty-one members stamped onto the roster — and both desks happen to reach their stamp calls inside the same sliver of time. Nothing about either desk is wrong: each is executing an honest, well-tested, single-desk loop, and each loop is running exactly as ch.2 through ch.6 taught loops to run. The question is what two honest loops do to each other when their censuses overlap on one field.',
  },
  {
    kind: 'para',
    text: 'Follow the pinned walk moment by moment. At t1 desk A executes its READ and the register it receives holds 41; the field still says 41. At t2 desk B executes its READ and gets the same 41 — the field has not moved, so the value is not even stale yet; it is simply still true. At t3 desk A completes its census: the ADD makes 42 in the register, the WRITE stores 42, and the field honestly becomes 42. At t4 desk B completes its census from its own register — the ADD makes 42, the WRITE stores 42 — and the field becomes 42 again, which is to say it does not change at all.',
  },
  {
    kind: 'table',
    caption: 'The interleave, moment by moment — two private registers, one field, one vanishing sign-up.',
    head: ['Moment', 'Desk A', 'the shared counter', 'Desk B'],
    rows: [
      ['t1', 'reads the field — sees 41', 'count = 41', '…'],
      ['t2', '…', 'count = 41', 'reads the field — sees 41'],
      ['t3', 'adds one, writes 42', 'count = 42', '…'],
      ['t4', '…', 'count = 42 — the same 42', 'adds one, writes 42 (from its stale 41)'],
      ['the verdict', 'one sign-up stamped', '42 — one short', 'one sign-up stamped'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The tiny lost-update walk. Both desks read 41; desk A writes 42; desk B — still computing from its stale 41 — writes the same 42, and the counter holds 42 though two sign-ups happened past 41. The honest 43, struck through on the right, never arrives; the loss is silent.',
    svg: jav71LostSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the lost-update interleave step by step and name exactly what was lost',
    steps: [
      'Take the counter at 41 — forty-one members stamped — and both desks arriving inside the same sliver of time, each running its own counter++ on the one shared field.',
      'So, at moment t1 desk A reads the field into its register and sees 41; at t2 desk B does the same and also sees 41 — two private registers now both hold 41, and the field itself is still untouched.',
      'Now, at t3 desk A adds one to its register and writes 42 back, so the field honestly becomes 42; at t4 desk B, still computing from its own copy of 41, adds one and also writes 42 — B’s write lands on top of A’s identical result.',
      'Check the arithmetic against the paperwork: two sign-ups genuinely happened past 41, so the honest value is $41 + 1 + 1 = 43$ — but the field holds 42, because B’s write landed on the value A had already produced from the same 41.',
      'Hence exactly one registration is lost — the honest 43 never arrives — and nothing anywhere complains: no exception, no warning, just a tally one short of the truth, with two members believing they are on the roster.',
    ],
    answer: 'The counter ends at 42 though two sign-ups happened past 41; the honest 43 never arrives. One registration is silently lost — desk B computed from the 41 it read before desk A’s write, and its 42 simply overwrote A’s.',
  },
  {
    kind: 'equation',
    latex: '41 + 1 + 1 = 43',
    note: 'The honest arithmetic of the tiny walk: two sign-ups past 41. The broken interleave leaves the field at 42 — one whole registration short, and silent about it.',
  },
  {
    kind: 'para',
    text: 'Name what was lost, because the arithmetic makes it exact. Two sign-ups genuinely happened past 41 — two members walked away from the desks believing they were on the roster — so the honest value is 43. The field holds 42. One whole registration is gone: not delayed, not queued, not repairable by any later step — simply never recorded, and the ledger is permanently one short. No retry will ever come, because no one knows a retry is owed.',
  },
  {
    kind: 'para',
    text: 'Now the silence, which is the walk’s most important property. The exceptions of ch.5.1 were, whatever else, honest: an ArithmeticException stops the program, prints its trace, and points at the line that broke. The lost update does none of that — both loops complete, both desks close cleanly, the program exits normally with a total that is simply wrong. The announcing exception and the silent wrong number are the two great failure families of this book, and the second is by far the harder one: an announced failure demands attention, while a silent one demands suspicion.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Fifty clean runs prove nothing',
    text: 'The honesty pin of the broken counter: the failure needs unlucky timing, so a program can pass fifty runs and fail on the fifty-first. “It worked when I tried it” is not evidence of correctness — it is a schedule you happened to enjoy. The disciplined question is never “did it print 2,000 today?” but “is every pair of accesses to the shared field protected by one of the doors this chapter prices?” Only the second question has a stable answer.',
  },
  {
    kind: 'para',
    text: 'The verdict on the mechanism deserves its own paragraph: the scheduler may pause a thread between any two of its steps — any two, without warning, at every boundary the machine exposes. The two gaps in the census are therefore permanently open doors, and a door that is always open will eventually be walked through. This is why “it worked on my machine” means nothing here: a schedule that dodged both gaps for a thousand runs is still a schedule, and schedules change with load, with hardware, with the version of everything. The race is not improbable; it is merely patient.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Race condition',
        def: 'A failure whose arrival depends on the relative timing or interleaving of two threads — the correctness of the result relies on lucky timing. The broken counter is a race; its varying total is the fingerprint.',
      },
      {
        term: 'Atomicity',
        def: 'The all-or-nothing property: an operation executes as one indivisible unit, so other threads see it complete or absent, never half-done. counter++ has it in appearance only — the census proves otherwise.',
      },
      {
        term: 'Lost update',
        def: 'A write silently overwritten because its author computed from a value another thread had already replaced. In the tiny walk, desk B’s 42 lands on top of desk A’s — and the honest 43 never arrives.',
      },
      {
        term: 'Intrinsic lock',
        def: 'The built-in, one-per-object lock that the synchronized keyword acquires on method entry and releases on exit. A desk holding it excludes the other desk entirely.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Race condition and atomicity, formally named',
    text: 'A race condition is a failure whose correctness depends on the relative timing of two threads — the right answer arrives only through lucky interleaving. Atomicity is the cure’s name: an operation is atomic when, from any other thread’s perspective, it either happens completely or does not happen at all — never half. The three-operation census of counter++ is the atomicity failure in miniature; the vanished 43 is the race condition in miniature; every fix in this chapter is a way to restore the second word using the first.',
  },
  {
    kind: 'heading',
    text: 'The lock door — one desk at a time, guaranteed',
  },
  {
    kind: 'para',
    text: 'Once you see the census, the fix almost designs itself: make the three operations indivisible. Java has a word for that built into the language from its first days, and it is not a library import — it is the synchronized keyword. Declaring a method synchronized attaches it to the one lock every object already carries, so the shared counter becomes its own gate. The door it opens is this section’s subject; a second door with no waiting line — the hardware’s own promise — waits one section beyond it.',
  },
  {
    kind: 'algorithm',
    title: 'The synchronized counter — the intrinsic lock guards the census',
    lines: [
      { code: 'class LockedCounter {', note: 'the same two lines of state as before' },
      { code: '  private int count = 0;', note: 'the same shared field' },
      { code: '  synchronized void stamp() { count++; }', note: 'take the counter’s intrinsic lock on entry — release on exit' },
      { code: '  synchronized int total() { return count; }', note: 'the read goes through the same door — a memory point 7.2 prices' },
      { code: '}', note: 'one word added — the interleaving is gone' },
    ],
    note: 'The keyword changes nothing about the census — counter++ is still three operations. What changes is the door: only one desk may be inside stamp at a time, so no other desk’s steps can fit into either gap. Run the morning and the tally is 2,000 — exactly, identically, on every single run.',
  },
  {
    kind: 'para',
    text: 'What the keyword buys is exclusion, and the object to thank is the object itself. Every Java object carries exactly one intrinsic lock; a synchronized instance method takes that object’s lock on entry and releases it on exit — the code runs as written, but the guarantee is per-object. While desk A is inside stamp holding the lock, desk B’s call to stamp blocks at the door: it does not error, it does not skip, and it does not return — it waits. When A’s call returns, the lock releases, and B enters to run its own census on whatever value A left behind.',
  },
  {
    kind: 'para',
    text: 'Notice what the lock does not change: the census. counter++ is still READ, ADD, WRITE, and the machine still executes all three inside the method. What vanished is the interleaving: no other desk’s steps can occupy either gap, because no other desk can be inside the door at all. The serial order of whole increments is restored — A’s three operations then B’s three, or B’s then A’s, but never a mixture. So every one of the 2,000 sign-ups adds exactly one to the field and none is overwritten, and the total is 2,000 exact — on every run, with no variance left to explain away.',
  },
  {
    kind: 'table',
    caption: 'The broken counter against the synchronized counter — same field, same census, one door apart.',
    head: ['', 'the broken counter', 'the synchronized counter'],
    rows: [
      ['the increment', 'three operations, interleavable anywhere', 'three operations — one desk inside at a time'],
      ['the other desk', 'steps into any gap it finds', 'blocks at the door until the lock is released'],
      ['the printed total', 'fewer than 2,000 — varies run to run', '2,000 EXACT — every run'],
      ['the failure mode', 'the silent wrong number', 'none'],
    ],
  },
  {
    kind: 'para',
    text: 'The door has a price, and honesty requires pricing it. While one desk stamps, the other stands at the door — waiting, doing nothing useful — and for the club’s tiny counter that price is invisible. Scale the hall up and the price scales too: a door held too long turns a two-desk morning into a one-desk morning with extra steps, and doors taken in careless orders can deadlock entirely — a trap 7.4 will price properly when the executors arrive. There is a second door with no waiting line at all — the hardware’s own conditional write — and it is the next section’s subject.',
  },
  {
    kind: 'para',
    text: 'One more discipline before the door changes. The lock only excludes if both desks use the same one: the guarantee belongs to the object whose lock is taken, so two counter objects, or one desk forgetting the keyword, both land silently back in the broken world. And the lock is not only about exclusion — it also carries memory guarantees between the desks, a story the memory model of 7.2 will make precise. For now the club’s rule is enough: shared mutable state, one lock, and every entrance and every read through the same door.',
  },
]
