import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Seat 5.3 — figure builder (part B): the unsafe-witness panel.        */
/* Self-contained; no imports beyond the types.                        */
/* ------------------------------------------------------------------ */

function os53UnsafeWitnessSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const box = (y: number, h: number, stroke: string, sw: number) =>
    `<rect x="24" y="${y}" width="332" height="${h}" rx="8" fill="#fef3c7" stroke="${stroke}" stroke-width="${sw}"/>`
  const badge = (y: number) =>
    `<rect x="288" y="${y + 6}" width="48" height="18" rx="4" fill="#16a34a"/><text x="312" y="${y + 19}" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">PASS</text>`
  return `<svg viewBox="0 0 720 424" role="img" aria-label="The unsafe witness: P0 requests (2,1,1); the request passes the claim check against need (2,2,1) and the shelf check against the vault (4,1,2), but the pretend-grant drains the last B, the vault falls to (2,0,1), no need row fits, zero safe sequences exist, so the banker rolls the grant back and P0 waits." font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="360" y="28" font-size="14" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE UNSAFE WITNESS — P0 requests (2,1,1) and must wait</text>
    <text x="360" y="48" font-size="12.5" fill="#0d9488" text-anchor="middle" ${halo}>both pre-checks pass — the grant is affordable — yet safety is not affordability</text>
    ${box(64, 58, '#16a34a', 1.5)}
    <text x="36" y="86" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>CHECK 1 · (2,1,1) ≤ Need P0 (2,2,1)</text>
    <text x="36" y="106" font-size="12" fill="#0f766e" ${halo}>PASS — P0 stays inside its declared claim</text>
    ${badge(64)}
    ${box(130, 58, '#16a34a', 1.5)}
    <text x="36" y="152" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>CHECK 2 · (2,1,1) ≤ Available (4,1,2)</text>
    <text x="36" y="172" font-size="12" fill="#0f766e" ${halo}>PASS — the shelf holds the units</text>
    ${badge(130)}
    ${box(196, 138, '#ea580c', 1.8)}
    <text x="36" y="218" font-size="12.5" font-weight="bold" fill="#166534" ${halo}>CHECK 3 · pretend-grant, then walk the state</text>
    <text x="36" y="238" font-size="12" fill="#0f766e" ${halo}>Available (4,1,2) − (2,1,1) = (2,0,1)</text>
    <text x="36" y="258" font-size="12" fill="#166534" ${halo}>P0 (0,1,0) <tspan fill="#dc2626">✗ no B</tspan> · P3 (2,1,1) <tspan fill="#dc2626">✗ no B</tspan></text>
    <text x="36" y="276" font-size="12" fill="#166534" ${halo}>P2 (5,1,2) <tspan fill="#dc2626">✗ no A</tspan> · P4 (3,2,2) <tspan fill="#dc2626">✗ no A, no B</tspan></text>
    <text x="36" y="294" font-size="12" fill="#166534" ${halo}>P1 (2,0,3) <tspan fill="#dc2626">✗ no C</tspan> — the only row wanting no B</text>
    <text x="36" y="322" font-size="12.5" font-weight="bold" fill="#dc2626" ${halo}>no need row fits (2,0,1) — zero safe sequences</text>
    <rect x="380" y="64" width="316" height="190" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
    <text x="538" y="88" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>THE LAST B</text>
    <text x="538" y="106" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>4 exist · 3 allocated · 1 free</text>
    <rect x="466" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="504" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="542" y="118" width="30" height="30" fill="#d97706"/>
    <rect x="580" y="118" width="30" height="30" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <line x1="583" y1="121" x2="607" y2="145" stroke="#dc2626" stroke-width="2"/>
    <line x1="607" y1="121" x2="583" y2="145" stroke="#dc2626" stroke-width="2"/>
    <text x="481" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="519" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="557" y="162" font-size="12" fill="#d97706" text-anchor="middle" ${halo}>held</text>
    <text x="595" y="162" font-size="12" font-weight="bold" fill="#16a34a" text-anchor="middle" ${halo}>free</text>
    <text x="538" y="182" font-size="12" fill="#dc2626" text-anchor="middle" ${halo}>the request takes the last free B → 0 remain</text>
    <text x="538" y="202" font-size="12" fill="#166534" text-anchor="middle" ${halo}>B = 0, yet P0, P2, P3, P4 still want a B</text>
    <text x="538" y="220" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>P1 wants no B — but 3 C where 1 remains</text>
    <rect x="380" y="266" width="316" height="58" rx="10" fill="#ffedd5" stroke="#dc2626" stroke-width="2"/>
    <text x="538" y="290" font-size="15" font-weight="bold" fill="#dc2626" text-anchor="middle" ${halo}>UNSAFE</text>
    <text x="538" y="310" font-size="12" fill="#166534" text-anchor="middle" ${halo}>the grant is refused; the tables roll back</text>
    <line x1="538" y1="326" x2="538" y2="340" stroke="#d97706" stroke-width="1.8"/>
    <polygon points="538,346 534,338 542,338" fill="#d97706"/>
    <rect x="24" y="348" width="672" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="360" y="370" font-size="12.5" font-weight="bold" fill="#166534" text-anchor="middle" ${halo}>ROLLBACK — Available (4,1,2), Allocation P0 (1,0,1), Need P0 (2,2,1): all restored</text>
    <text x="360" y="390" font-size="12" fill="#0f766e" text-anchor="middle" ${halo}>the refusal costs nothing — the state is exactly the one it started in; P0 waits</text>
  </svg>`
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The Resource-Request Protocol: Three Checks and a Rollback' },
  { kind: 'para', text: 'The safety walk answers one question: is this state safe? The resource-request protocol answers the question the system actually faces at run time: may this particular request be granted now? The two are one algorithm — the protocol is the walk wrapped in bookkeeping — but the wrapper is where students lose examination marks and where real bankers earn their keep. When process Pi hands in a request vector, the banker runs three checks in strict order, and each check asks a different question: legality, affordability, and safety.' },
  { kind: 'list', marker: 'decimal', items: [
    'Check the promise: is Request ≤ Need? If not, raise an error condition — the process has exceeded its declared maximum claim. This is not a wait and not a polite refusal; the contract itself is broken, and the banker will not pretend otherwise.',
    'Check the shelf: is Request ≤ Available? If not, the process must wait — the units are simply not free. This is ordinary shortage; no danger has been demonstrated yet.',
    'Check the future: pretend to grant — subtract the request from Available, add it to Allocation, subtract it from Need — and run the safety walk on the pretend state. If the pretend state is safe, keep the grant; if it is unsafe, restore the old state and make the process wait.',
  ] },
  { kind: 'algorithm', title: 'The resource-request protocol (the banker\u2019s three checks)', lines: [
    { code: 'check 1: Request[i] ≤ Need[i] ? — else raise ERROR', note: 'the process promised this ceiling; asking more breaks the contract' },
    { code: 'check 2: Request[i] ≤ Available ? — else WAIT', note: 'ordinary shortage — the shelf cannot fill the request yet' },
    { code: 'pretend-grant: Available −= Request[i] ; Allocation[i] += Request[i] ; Need[i] −= Request[i]', note: 'bookkeeping only — nothing has physically moved yet' },
    { code: 'run the safety walk on the pretend state', note: 'could every process still finish from here?' },
    { code: 'safe → keep the grant ; unsafe → restore the old state, WAIT', note: 'the rollback returns the tables to exactly where they were' },
  ], note: 'the verdict vocabulary matters: a failed check 1 is an error, a failed check 2 is a wait, a failed check 3 is a wait — three different fates for three different findings.' },
  { kind: 'para', text: 'The subtlety deserves its own margin note: passing checks 1 and 2 proves only that the request is legal and affordable — the promise covers it, and the shelf holds it. Check 3 asks a different question entirely: would the system still be able to finish everyone after paying? A request can sail through both pre-checks and still be refused, because affordability is not safety. Our ledger now produces the cleanest such witness you will meet in any examination hall — a request that is legal, honest, payable, and refused anyway.' },
  { kind: 'example', title: 'Illustration 3. The request that must be refused.', steps: [
    'Take P0\u2019s request: $(2,1,1)$.',
    'Check 1 — the promise: $(2,1,1)\\le(2,2,1)$, P0\u2019s need. Coordinate by coordinate: 2 ≤ 2, 1 ≤ 2, 1 ≤ 1. Pass — P0 stays inside its claim.',
    'Check 2 — the shelf: $(2,1,1)\\le(4,1,2)$, the vault. Pass — the units exist and are free right now.',
    'Now the pretend-grant. Available: $(4,1,2)-(2,1,1)=(2,0,1)$. Allocation P0: $(1,0,1)+(2,1,1)=(3,1,2)$. Need P0: $(2,2,1)-(2,1,1)=(0,1,0)$.',
    'Check the walk on the pretend state, Work $=(2,0,1)$. P0\u2019s own remaining need is $(0,1,0)$: one B, and zero B remain. P1 needs $(2,0,3)$: A and B fit exactly, but the C column asks 3 where 1 remains. P2 needs $(5,1,2)$: 5 A where 2 remain. P3 needs $(2,1,1)$: one B where zero remain. P4 needs $(3,2,2)$: three A and two B where two A and zero B remain.',
    'So, not one row fits $(2,0,1)$: Work never grows, no process can finish, and the enumeration returns zero safe sequences. The pretend state is unsafe.',
    'Hence the banker rolls back: Available, P0\u2019s allocation, and P0\u2019s need return to their pre-request values, and P0 waits. The system state is exactly the one it started in — nothing was lost by the refusal.',
  ], answer: 'refused — legal and affordable, but the pretend-grant leaves zero safe sequences; P0 waits, the grant is rolled back.' },
  { kind: 'table', caption: 'The pretend state after granting P0\u2019s (2,1,1): the vault holds (2,0,1), and every need row is refused by at least one column.', head: ['Process', 'Allocation after', 'Need after', 'Refused by the vault (2,0,1)'], rows: [
    ['P0', '(3,1,2)', '(0,1,0)', 'wants 1 B — 0 remain'],
    ['P1', '(2,1,0)', '(2,0,3)', 'wants 3 C — 1 remains'],
    ['P2', '(1,1,2)', '(5,1,2)', 'wants 5 A — 2 remain'],
    ['P3', '(0,1,1)', '(2,1,1)', 'wants 1 B — 0 remain'],
    ['P4', '(1,0,1)', '(3,2,2)', 'wants 3 A and 2 B — 2 A and 0 B remain'],
  ] },
  { kind: 'figure', caption: 'The unsafe witness end to end: P0\u2019s request (2,1,1) passes the promise check against its need (2,2,1) and the shelf check against the vault (4,1,2) — but the pretend-grant drains the last B, the vault falls to (2,0,1), no need row fits, and zero safe sequences exist. The banker undoes the grant, restores (4,1,2), and P0 waits.', svg: os53UnsafeWitnessSvg() },
  { kind: 'para', text: 'Read the anatomy of the refusal, because it is the B column\u2019s story from start to finish. Class B has four instances in existence; three are already allocated; the request takes the fourth, and the vault\u2019s B falls to zero. Four of the five need rows want at least one B — P0 one, P2 one, P3 one, P4 two — and the fifth, P1\u2019s (2,0,3), asks for no B at all but is refused by the C column instead: it wants 3 C where the pretend vault holds 1. Scarcity, not malice, closes every door at once. A single coordinate — the zero in the vault\u2019s B position — is the whole verdict, which is the comparison law of the last section doing its worst work.' },
  { kind: 'para', text: 'Now the sentence this witness was built to teach: the pretend state was unsafe, but it was not deadlocked. No process was blocked — all five were running with claims outstanding, and had they released amicably instead of demanding up to their promises, no deadlock would ever have formed. An unsafe state has surrendered the wheel; the deadlock region is a further step the processes might never take. Connect this to 5.2\u2019s honesty: with multiple instances per class, a cycle in the resource-allocation graph is a warning, not a verdict — and the banker\u2019s arithmetic is the exact test the graph cannot supply. The refusal happened precisely because, in the pretend state, there exists a future of legal, claim-respecting requests that ends in 5.1\u2019s frozen set. The banker does not gamble on that future not arriving.' },
  { kind: 'para', text: 'Notice, too, what the banker did not do. It did not seize anything, reorder anything, or break any of the four conditions — all four may hold simultaneously in our ledger\u2019s state, and the banker leaves every one of them intact. Avoidance is not prevention\u2019s fifth door; it is the doorman. It keeps the system inside the safe region by declining the one step that would exit, and in exchange it accepts the awkward truth of its office: an affordable request, from a promise-keeping process, can still be told to wait. P0\u2019s request was legal, honest, and payable — and refused anyway.' },
  { kind: 'para', text: 'The wait is not a sentence; it is a queue position. When some other process finishes and returns its units, the vault refills, and P0\u2019s request can be reheard — the three checks run again on the new arithmetic, and a request refused today may be granted a moment from now. That is the practical meaning of the avoidance family: the system stays safe not by breaking the deadlock conditions but by rationing entry into the states where they could close. The price, as the closing section will tally, is bookkeeping — claims declared in advance, and a safety walk re-run on every request that clears both pre-checks.' },
  { kind: 'callout', tone: 'warn', title: 'The two verdicts examiners love to conflate', text: 'Unsafe is not deadlocked. Unsafe means no safe sequence exists — a fact about the worst case; deadlocked means a set of processes is blocked forever right now — a fact about the present. The pretend state of Illustration 3 was unsafe and nothing more. And the rollback is real bookkeeping, not theater: the pretend-grant touches only the banker\u2019s tables, and a refusal restores them exactly, so a refused process has lost nothing but time. A waiting process is not a deadlocked process — 5.1\u2019s starvation-versus-deadlock distinction rides again.' },
]
