import type { Block } from '../../../src/data/library/types'

// part-db11-b.ts — seat 11, lesson 1.1 'Why Files Stop Being Enough', middle third:
// the update anomaly walked (one move, two copies, one missed — the disagreement),
// and the duplication census opened (registry: db11AnomalySvg).

function db11AnomalySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const card = (x: number, y: number, fileTitle: string, addr: string, badge: string, badgeFill: string, stroke: string): string =>
    `<rect x="${x}" y="${y}" width="252" height="58" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="${stroke}" stroke-width="1.4"/>` +
    `<text x="${x + 14}" y="${y + 20}" font-family="${font}" font-size="12" fill="#64748b">${fileTitle}</text>` +
    `<text x="${x + 14}" y="${y + 44}" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${addr}</text>` +
    `<rect x="${x + 178}" y="${y + 14}" width="60" height="20" rx="10" fill="${badgeFill}"/>` +
    `<text x="${x + 208}" y="${y + 28}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">${badge}</text>`

  const before =
    `<text x="350" y="52" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">before the move — both files agree on one fact</text>` +
    card(48, 64, 'payroll.txt · Daniel Osei', '50 Hill Crest', 'copy 1', '#2563eb', '#94a3b8') +
    card(400, 64, 'benefits.txt · Daniel Osei', '50 Hill Crest', 'copy 2', '#2563eb', '#94a3b8') +
    `<line x1="300" y1="93" x2="400" y2="93" stroke="#059669" stroke-width="1.6"/>` +
    `<text x="350" y="85" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">agree</text>` +
    `<path d="M 342 99 l 5 5 l 9 -9" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round"/>`

  const move =
    `<line x1="350" y1="128" x2="350" y2="162" stroke="#7c3aed" stroke-width="1.7"/>` +
    `<path d="M 350 174 L 344 162 L 356 162 Z" fill="#7c3aed"/>` +
    `<text x="366" y="142" font-family="${font}" font-size="12.5" fill="#1e293b">the move — one real change</text>` +
    `<text x="366" y="158" font-family="${font}" font-size="12.5" fill="#64748b">50 Hill Crest → 12 Willow Court</text>`

  const after =
    `<text x="350" y="198" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">after — payroll updated, benefits missed</text>` +
    card(48, 210, 'payroll.txt · Daniel Osei', '12 Willow Court', 'edited', '#d97706', '#d97706') +
    card(400, 210, 'benefits.txt · Daniel Osei', '50 Hill Crest', 'missed', '#dc2626', '#dc2626') +
    `<line x1="300" y1="239" x2="400" y2="239" stroke="#dc2626" stroke-width="1.6"/>` +
    `<text x="350" y="231" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">disagree</text>` +
    `<path d="M 344 246 l 12 12 M 356 246 l -12 12" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>`

  const witness =
    `<rect x="120" y="284" width="9" height="9" rx="2" fill="#059669"/>` +
    `<text x="138" y="293" font-family="${font}" font-size="12" fill="#334155">the payslip, printed from the fresh copy, arrives at 12 Willow Court</text>` +
    `<rect x="120" y="302" width="9" height="9" rx="2" fill="#dc2626"/>` +
    `<text x="138" y="311" font-family="${font}" font-size="12" fill="#334155">the plan letter, printed from the stale copy, is returned by the post</text>` +
    `<text x="350" y="334" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">no file-system service notices — the OS sees bytes, not facts</text>`

  return (
    `<svg viewBox="0 0 700 348" role="img" aria-label="The update anomaly walked. Before the move, payroll.txt and benefits.txt both store 50 Hill Crest for Daniel Osei and agree. One real change — the move to 12 Willow Court — must land in two copies: payroll.txt is edited, benefits.txt is missed, and the two files now disagree.">` +
    before +
    move +
    after +
    witness +
    `</svg>`
  )
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'One Move, Two Copies: the Update Anomaly' },
  { kind: 'para', text: 'Nothing in the two-file arrangement has failed yet. The redundancy is priced but dormant — twelve stored values sitting quietly for six facts, costing a little storage and nothing else. What wakes it is the most ordinary event in any office’s year: an employee moves house. Daniel Osei has lived at 50 Hill Crest since he joined the firm; this month he moves to 12 Willow Court. In the real world this is one change — one fact, one form, one phone call to the office. In the stored world of the firm it is two changes, because the arrangement stores Daniel’s address twice, once per file. The real world counts one; the files count two. That mismatch — one real change priced as several stored changes — is the **update anomaly**, and it is the engine of everything that follows.' },
  { kind: 'para', text: 'Walk the change as the offices actually would. The payroll clerk hears the news first — the removal van was visible from the window — opens payroll.txt, finds the row whose name is Daniel Osei, and rewrites the address field from 50 Hill Crest to 12 Willow Court: copy 1 edited. For the firm to stay truthful, the same news must now travel down the corridor, and the benefits office must open benefits.txt, find the same-named row, and rewrite its address field too: copy 2. Notice what the arrangement quietly assumed at every step: that the news travels, that someone opens the second file, that someone edits the second copy. No pointer, trigger or memo *in the system* enforces any of it. The two edits are two independent acts, coordinated by hope.' },
  { kind: 'algorithm', title: 'The two-file address update, as the arrangement actually runs it.', lines: [
    { code: 'procedure address_update(E, A_new):', note: 'one real-world change enters: employee E now lives at A_new' },
    { code: '  r1 := find_row(payroll.txt, name = E)', note: 'the fact has two homes, so one change has two places to land' },
    { code: '  r2 := find_row(benefits.txt, name = E)', note: 'nothing in either file points at the other — the link lives only in office habit' },
    { code: '  rewrite(r1, address := A_new)   // copy 1', note: 'the payroll clerk does this reliably; it is visible work with a deadline attached' },
    { code: '  rewrite(r2, address := A_new)   // copy 2', note: 'done only if the news arrives and someone acts — the whole safety margin is a memory' },
    { code: '  return done                      // no comparison, no check', note: 'reported done even when copy 2 was never touched: no step can see the other file' },
  ], note: 'Every line is a separate act against a separate file, and the OS beneath it all sees bytes, not facts. The procedure is correct only under an assumption the arrangement cannot enforce — that every home of the fact is found and edited, every time, forever. Replace the two homes with one shared home and the assumption disappears along with the anomaly.' },
  { kind: 'para', text: 'Now the miss — and it deserves a slow walk, because the failure is silent. The benefits office never hears. The memo sits in an inbox; the clerk who would have known is on leave; the removal van was not visible from that window. benefits.txt still says 50 Hill Crest. Nothing crashes, no error is raised, no log records a problem: both files remain perfectly valid flat files, each internally well-formed, and the operating system reports both as healthy. The failure is not *in* either file — it is *between* them. Run the firm’s business against the pair and the disagreement surfaces within weeks: the payslip, printed from payroll.txt, arrives at 12 Willow Court; the plan letter, printed from benefits.txt, is mailed to 50 Hill Crest and returned by the postal service. Ask the two files where Daniel Osei lives and they return two different answers — **data inconsistency**, the state of copies that no longer agree.' },
  { kind: 'figure', caption: 'The anomaly walked, top to bottom. Before the move, both files store 50 Hill Crest and agree — two copies, one fact. One real change must land in two homes: payroll.txt is edited to 12 Willow Court, benefits.txt is missed, and the pair now returns two different answers to one question — while no file-system service notices anything at all.', svg: db11AnomalySvg() },
  { kind: 'terms', items: [
    { term: 'update anomaly', def: 'a change to one real-world fact that must be written in several stored places for the records to stay consistent — one real change, d stored edits.' },
    { term: 'data inconsistency', def: 'the state in which copies of the same fact no longer agree; on the walked roster, payroll.txt saying 12 Willow Court while benefits.txt still says 50 Hill Crest.' },
  ] },
  { kind: 'para', text: 'The returned envelope deserves a second look, because readers consistently misprice it. The damage is not the postage. The damage is that the firm’s records have silently stopped being an authority: any answer the firm now gives about Daniel’s address depends on which file was asked, and the firm cannot tell which answer is current without going *outside* its own records — telephoning Daniel, in effect, to find out what its files should already say. An inconsistency, once born, never heals itself. No mechanism in the arrangement compares the two files, so the disagreement persists until a human audits both, line against line, and nobody is scheduled to. Copies do not reconcile; only people do, and only when someone notices.' },
  { kind: 'example', title: 'Illustration 2. Walk the anomaly to its end.', steps: [
    'Take the roster in its post-move state: payroll.txt says Daniel Osei lives at 12 Willow Court; benefits.txt still says 50 Hill Crest.',
    'So, the two files now return different answers to one question — where does Daniel Osei live? — which is the definition of inconsistency between copies.',
    'Now, trace the business cost: the plan letter, printed from the stale copy, is mailed to 50 Hill Crest and returns weeks later, while the payslip, printed from the fresh copy, arrives on time — the firm’s two offices have told two different stories about one employee.',
    'Check what the files themselves report: nothing. Both are syntactically perfect flat files, and no file-system service compares them, because the operating system sees bytes, not facts.',
    'Hence the failure is structural, not clerical: one real change was stored twice and edited once, and the arrangement had no mechanism — only a hope — connecting the two edits.',
  ], answer: 'One fact, two homes, one edit — the copies disagree, and nothing in the system can notice.' },
  { kind: 'para', text: 'Say the standard reply out loud, because every reader is thinking it: *tell the clerks to be more careful.* It is the wrong fix, and understanding why is this lesson’s first piece of engineering discipline. Carefulness is a behavioural property — it must be re-purchased on every update, by every clerk, forever, across every file the firm will ever add. The anomaly is a structural property — it follows from storing the fact twice, and it will collect its bill on any busy week, at any headcount, however earnest the staff. A structural property cannot be paid off with a behavioural promise. Only a structural change retires it: store the shared fact once, so that one real change is one stored change, and there is no second copy to forget. That is the database answer — one fact stored once — and Section 5 signs it into a contract.' },
  { kind: 'callout', tone: 'warn', title: 'The tempting wrong fixes', text: 'Three wrong fixes to be able to name on sight. *Be more careful* fails because it is behavioural: discipline must be re-purchased on every single update, forever, and the anomaly collects exactly when attention runs out. *Add a memo procedure* fails because procedures decay precisely when staff turnover is highest — and the anomaly is likeliest in exactly those weeks. *Copy payroll.txt over benefits.txt nightly* is the most seductive and the worst: the synchronisation copy is itself a d-home update in disguise, it carries the salary column into the benefits office (a security leak this lesson names honestly in Section 4), and it silently overwrites any legitimate plan edits made in the meantime.' },

  { kind: 'heading', text: 'The Duplication Census: Pricing the d' },
  { kind: 'para', text: 'The walked anomaly is one employee, one move, one missed copy — an anecdote. The census turns the anecdote into arithmetic, and it needs only one number. Let **d** — the *duplication factor* — be the number of separate places in which the same fact is stored. The firm’s address fact has $d = 2$: payroll.txt and benefits.txt, one home each. Nothing in the argument depended on the number two. Had the firm also kept parking.txt, with rows name, address and bay, the same address fact would ride $d = 3$ files; the badging file of Section 1’s closing paragraphs would push it further still. Every cost this lesson has met so far is a simple function of d, and the function is worth writing down and keeping.' },
  { kind: 'para', text: 'Price the three costs on d, holding the roster’s six employees fixed. *Storage:* the address fact occupies $6 \\times d$ stored values — twelve values at $d = 2$, eighteen at $d = 3$ — always against the same six facts. *Redundancy:* the redundant copies number $6d - 6$ — six at $d = 2$, twelve at $d = 3$ — because each added home duplicates the entire fact set once more. *Update work:* a complete, correct update of the fact touches exactly $d$ stored values — two edits at $d = 2$, three at $d = 3$ — because one real change must land in every home. And the failure mode falls out of the same number: any edit count below $d$ — a single missed copy is enough — leaves at least one home stale, which is precisely the inconsistency Section 2 walked. One number prices storage, work and risk together.' },
  { kind: 'derivation', title: 'The d-census, priced on the roster.', statement: 'For the firm’s address fact at duplication factor d, price storage, update work and the inconsistency risk — the census pinned for $d = 2$ and $d = 3$.', steps: [
    { label: 'Count the facts', formula: '6', explanation: 'six employees, one current address each — the real world contributes exactly six facts, no matter what storage decides.' },
    { label: 'Count the homes', formula: 'd', explanation: 'the duplication factor: how many separate files carry the address column. Our firm has two; the census walks two and three.' },
    { label: 'Price storage', formula: '\\text{stored values} = 6d', explanation: 'each of the six facts is written once per home: twelve stored values at $d = 2$, eighteen at $d = 3$.' },
    { label: 'Price redundancy', formula: '\\text{redundant copies} = 6d - 6 = 6(d-1)', explanation: 'only six of the stored values carry information; the rest are duplicates — six redundant at $d = 2$, twelve at $d = 3$.' },
    { label: 'Price an update', formula: '\\text{edits per complete change} = d', explanation: 'one real change must land in every home: two edits at $d = 2$, three at $d = 3$. Any edit count below d — one miss is enough — is the walked anomaly.' },
  ], result: 'At duplication factor $d$, the firm stores $6d$ values for 6 facts, performs $d$ edits per real change, and any single missed edit turns redundancy into inconsistency — storage, work and risk priced on one number.' },
  { kind: 'formula', name: 'The duplication census (edits per complete change)', latex: '\\text{copies touched by one complete update} = d', note: 'One real-world change must land in every home of the fact: 2 copies at $d = 2$ and 3 at $d = 3$, exactly as pinned. Any edit count below $d$ leaves the homes disagreeing — the inconsistency witness of Section 2.' },
  { kind: 'para', text: 'Read the census as a design law rather than a complaint. Redundancy is not an accident that happens to data; it is a decision — each added home is a decision someone made, usually one file at a time, usually for locally good reasons — and every home multiplies storage, multiplies the edits a real change requires, and opens one more place to be wrong. The trade is not automatically bad, and honesty requires saying so: later lessons meet redundancy that is *deliberate* — copies kept for speed, or for survival when hardware fails — but under the engine’s management, where every copy is tracked, updated and reconciled by the system rather than by memo. The disease this lesson prices is not duplication itself; it is unmanaged duplication — homes nobody owns and edits nobody counts.' },
  { kind: 'para', text: 'The census also explains why the failure felt sudden in Section 2. At $d = 1$ — a fact with a single home — there is no second copy to disagree with, and inconsistency *between copies* is structurally impossible, whatever the clerk does. The moment $d$ reaches 2, the arrangement acquires a state no single file can occupy: the pair can agree or disagree, and every update becomes a vote the homes must cast together, with no teller counting. The anomaly, in other words, is not a property of any file; it is a property of the *set* of files. That is the first appearance of a theme the whole book keeps returning to: the interesting questions in data management are questions about arrangements — sets of stored values and the rules that bind them — not questions about any single value.' },
  { kind: 'para', text: 'Finally, read the census back over our own firm, because a number kept abstract is a number half-learned. At the firm’s $d = 2$: twelve stored address values for six facts; six redundant copies; two edits owed on every move; and exactly two ways to miss, of which any one — a memo unread, a clerk on leave — leaves the homes disagreeing. Section 3’s remaining pages make the same reading concrete at $d = 3$, and the exercise set asks you to reproduce the whole ledger yourself. Then the audit widens: the duplication family is the arrangement’s deepest disease, but not its only one, and Section 4 names the rest.' },
]
