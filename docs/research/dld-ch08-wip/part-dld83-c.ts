// CS RUN 31 · seat 8.3 Analysis of Fundamental-Mode Circuits · PART c
// Sections 5-7 + the quiz block (V-DLD83) + the exercises block.
// Builders assigned by the orchestrator: dld83WalkSvg(), dld83LatchSubsetSvg().

import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Solution-figure builders (part-c registry names — must match)      */
/* ------------------------------------------------------------------ */

/**
 * The walk strip. The five pinned legs of the analysis walk of the
 * set-dominant cell Y = S + Ey′, one input move per leg: a moving leg
 * shows its unstable start value, the move arrow, and the ringed settle
 * value; a hold leg shows the ringed value with no move at all.
 */
export function dld83WalkSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const legs = [
    { tag: '(S,E) = (1,0)', from: 'y = 0', to: 'y = 1', hold: false, verdict: 'set — settles at 1' },
    { tag: '(S,E) = (0,0)', from: 'y = 1', to: 'y = 0', hold: false, verdict: 'no hold without E' },
    { tag: '(S,E) = (0,1)', from: 'y = 0', to: 'y = 0', hold: true, verdict: 'holds 0 (enabled)' },
    { tag: '(S,E) = (1,1)', from: 'y = 0', to: 'y = 1', hold: false, verdict: 'set through the gate' },
    { tag: '(S,E) = (0,1)', from: 'y = 1', to: 'y = 1', hold: true, verdict: 'holds 1 — memory' },
  ]
  let s = `<svg viewBox="0 0 780 250" ${font} role="img" aria-label="The five-leg walk of the set-dominant cell Y = S plus E y prime. Five panels, one per leg. Leg one: input S comma E equals one comma zero, y moves from 0 to 1, set. Leg two: S comma E equals zero comma zero, y falls from 1 to 0, no hold without E. Leg three: S comma E equals zero comma one, y holds 0. Leg four: S comma E equals one comma one, y moves from 0 to 1, set through the gate. Leg five: S comma E equals zero comma one, y holds 1, the enabled memory. Ringed values are stable cells where Y equals y.">`
  s += `<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">The five-leg walk of the set-dominant cell Y = S + Ey′</text>`
  legs.forEach((leg, i) => {
    const x0 = 12 + i * 156
    const cx = x0 + 66
    s += `<text x="${cx}" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="${muted}">leg ${i + 1}</text>`
    s += `<rect x="${x0}" y="56" width="132" height="120" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${cx}" y="78" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${leg.tag}</text>`
    if (leg.hold) {
      s += `<ellipse cx="${cx}" cy="118" rx="20" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${cx}" y="122" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${leg.to}</text>`
      s += `<text x="${cx}" y="149" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>no move — Y = y</text>`
    } else {
      s += `<text x="${cx}" y="103" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>${leg.from}</text>`
      s += `<line x1="${cx}" y1="110" x2="${cx}" y2="125" stroke="${accent}" stroke-width="1.5"/>`
      s += `<path d="M ${cx} 132 L ${cx - 4.5} 124.5 L ${cx + 4.5} 124.5 Z" fill="${accent}"/>`
      s += `<ellipse cx="${cx}" cy="146" rx="20" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${cx}" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${leg.to}</text>`
    }
    s += `<text x="${cx}" y="168" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${leg.verdict}</text>`
    if (i < 4) {
      const gx = x0 + 132
      s += `<line x1="${gx + 3}" y1="116" x2="${gx + 14}" y2="116" stroke="${muted}" stroke-width="1.2"/>`
      s += `<path d="M ${gx + 21} 116 L ${gx + 14} 112.5 L ${gx + 14} 119.5 Z" fill="${muted}"/>`
    }
  })
  s += `<ellipse cx="56" cy="222" rx="13" ry="8.5" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="78" y="226" font-size="11" fill="${muted}">ringed = stable cell (Y = y)</text>`
  s += `<line x1="300" y1="212" x2="300" y2="224" stroke="${accent}" stroke-width="1.5"/>`
  s += `<path d="M 300 230 L 295.5 222.5 L 304.5 222.5 Z" fill="${accent}"/>`
  s += `<text x="316" y="226" font-size="11" fill="${muted}">the move: the secondary alone changes — the input holds still</text>`
  s += `</svg>`
  return s
}

/**
 * The latch-subset panel. Top: the gated D latch Y = DE + yE′ run
 * through the six steps — the 8-total-state census over the four input
 * columns, six cells ringed stable, the two unstable cells showing
 * their named moves. Bottom: the two uses — a latch alone is honest
 * temporary storage; a latch closed in a feedback loop with E held at
 * 1 is the 6.1 race-around, cured only by bounded windows.
 */
export function dld83LatchSubsetSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = `<svg viewBox="0 0 760 352" ${font} role="img" aria-label="The gated D latch Y = D E plus y E prime as a fundamental-mode census. A four-column by two-row table over input columns D comma E equals zero zero, zero one, one zero, one one, and secondary rows y equals zero and y equals one. The E equals zero columns hold on both rows; the E equals one columns write — six cells ringed stable, two unstable cells showing their moves. Below, two panels: a latch alone is honest temporary storage; a latch closed in a feedback loop with E held at one is the 6.1 race-around, cured by pulse-width discipline, master-slave, or edge triggering.">`
  s += `<text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">The gated D latch is a fundamental-mode circuit — Y = DE + yE′</text>`
  s += `<text x="182" y="46" text-anchor="end" font-size="11" fill="${muted}">columns (D, E)</text>`
  s += `<rect x="190" y="50" width="400" height="24" fill="${accent}" fill-opacity="0.06"/>`
  const colX = [240, 340, 440, 540]
  const heads = ['(0,0)', '(0,1)', '(1,0)', '(1,1)']
  heads.forEach((h, i) => {
    s += `<text x="${colX[i]}" y="66" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${h}</text>`
  })
  s += `<rect x="190" y="74" width="400" height="68" fill="none" stroke="${ink}" stroke-width="1.2"/>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${190 + i * 100}" y1="74" x2="${190 + i * 100}" y2="142" stroke="${ink}" stroke-width="1"/>`
  }
  s += `<line x1="190" y1="108" x2="590" y2="108" stroke="${ink}" stroke-width="1"/>`
  s += `<text x="182" y="95" text-anchor="end" font-size="12" fill="${ink}">y = 0</text>`
  s += `<text x="182" y="129" text-anchor="end" font-size="12" fill="${ink}">y = 1</text>`
  const stable0 = [true, true, true, false]
  const stable1 = [true, false, true, true]
  const val0 = ['0', '0', '0', '1']
  const val1 = ['1', '0', '1', '1']
  for (let c = 0; c < 4; c++) {
    if (stable0[c]) {
      s += `<ellipse cx="${colX[c]}" cy="91" rx="16" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${colX[c]}" y="95" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${val0[c]}</text>`
    } else {
      s += `<text x="${colX[c]}" y="95" text-anchor="middle" font-size="12.5" fill="${muted}" ${halo}>${val0[c]} ↓</text>`
    }
  }
  for (let c = 0; c < 4; c++) {
    if (stable1[c]) {
      s += `<ellipse cx="${colX[c]}" cy="125" rx="16" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${colX[c]}" y="129" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${val1[c]}</text>`
    } else {
      s += `<text x="${colX[c]}" y="129" text-anchor="middle" font-size="12.5" fill="${muted}" ${halo}>${val1[c]} ↑</text>`
    }
  }
  const verdicts = ['hold', 'write 0', 'hold', 'write 1']
  const vcol = [success, accent, success, accent]
  verdicts.forEach((v, i) => {
    s += `<text x="${colX[i]}" y="160" text-anchor="middle" font-size="11.5" font-weight="600" fill="${vcol[i]}">${v}</text>`
  })
  s += `<text x="380" y="178" text-anchor="middle" font-size="11" fill="${muted}">8 total states — 6 ringed stable (Y = y); the two unringed cells name their next secondary</text>`
  s += `<text x="380" y="193" text-anchor="middle" font-size="11" fill="${muted}">↓ moves to y = 1, ↑ moves to y = 0 · E = 1 writes D, E = 0 holds y</text>`
  // Panel A — the honest use
  s += `<rect x="16" y="206" width="352" height="128" rx="8" fill="${success}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="192" y="228" text-anchor="middle" font-size="12" font-weight="600" fill="${success}">The honest use — temporary storage</text>`
  s += `<line x1="96" y1="265" x2="180" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 186 265 L 178 261.5 L 178 268.5 Z" fill="${ink}"/>`
  s += `<text x="88" y="269" text-anchor="middle" font-size="11" fill="${ink}">D</text>`
  s += `<rect x="190" y="248" width="72" height="34" rx="4" fill="${success}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.2"/>`
  s += `<text x="226" y="269" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>latch</text>`
  s += `<line x1="262" y1="265" x2="286" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 292 265 L 284 261.5 L 284 268.5 Z" fill="${ink}"/>`
  s += `<text x="302" y="269" text-anchor="middle" font-size="11" fill="${ink}">Q</text>`
  s += `<line x1="226" y1="296" x2="226" y2="287" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 226 282 L 222.5 289 L 229.5 289 Z" fill="${ink}"/>`
  s += `<text x="240" y="300" text-anchor="middle" font-size="10.5" fill="${muted}">E</text>`
  s += `<text x="192" y="322" text-anchor="middle" font-size="10.5" fill="${muted}">E = 1: Q follows D · E = 0: Q holds — no loop</text>`
  // Panel B — the forbidden use
  s += `<rect x="392" y="206" width="352" height="128" rx="8" fill="${danger}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="568" y="228" text-anchor="middle" font-size="12" font-weight="600" fill="${danger}">The forbidden use — a latch in a feedback path</text>`
  s += `<line x1="420" y1="265" x2="484" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 490 265 L 482 261.5 L 482 268.5 Z" fill="${ink}"/>`
  s += `<text x="411" y="269" text-anchor="middle" font-size="11" fill="${ink}">D</text>`
  s += `<circle cx="446" cy="265" r="2.6" fill="${danger}"/>`
  s += `<rect x="492" y="248" width="72" height="34" rx="4" fill="${danger}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.2"/>`
  s += `<text x="528" y="269" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>latch</text>`
  s += `<line x1="564" y1="265" x2="592" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<text x="602" y="269" text-anchor="middle" font-size="11" fill="${ink}">Q</text>`
  s += `<path d="M 594 265 H 608 Q 614 265 614 258 V 244 Q 614 237 607 237 H 453 Q 446 237 446 244 V 254" fill="none" stroke="${danger}" stroke-width="1.5"/>`
  s += `<path d="M 446 260 L 442.5 252.5 L 449.5 252.5 Z" fill="${danger}"/>`
  s += `<line x1="528" y1="296" x2="528" y2="287" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 528 282 L 524.5 289 L 531.5 289 Z" fill="${ink}"/>`
  s += `<text x="544" y="300" text-anchor="start" font-size="10.5" fill="${danger}">E held at 1 — the race-around</text>`
  s += `<text x="568" y="322" text-anchor="middle" font-size="10.5" fill="${muted}">6.1’s cures: pulse-width · master-slave · edge-trigger</text>`
  s += `</svg>`
  return s
}

/* ------------------------------------------------------------------ */
/* Blocks — sections 5, 6, 7, then the quiz and the exercises          */
/* ------------------------------------------------------------------ */

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The stability ledger — every cell owes a verdict' },

  {
    kind: 'para',
    text: 'A transition table is a static picture; a circuit is a motion. The **stability ledger** is the bridge between them: an accounting that extends the circled flow table of the previous section with a verdict for every cell of the census. The ledger’s first clause is pure bookkeeping: every unstable cell specifies **exactly one** next secondary. The excitation $Y$ is a single-valued function of the inputs and the present secondary — one cell, one computed value — so an unstable entry never offers a choice of destinations. It names one row, the machine moves there, and, if a stable state exists in that column, the walk ends on it. Move-and-settle is the ordinary fate of an unstable cell. Nothing in the arithmetic forces the settling half of that sentence to hold, and the exception is important enough to own a name of its own — but first, the bookkeeping.',
  },
  {
    kind: 'para',
    text: 'Enter the flagship’s ledger line by line. The census shape is 4 columns × 2 rows = 8 total states. The column $(S,E) = (0,0)$ computes $Y = 0$: the row $y = 0$ satisfies $Y = y$ and is circled, while the row $y = 1$ is unstable and names the next secondary $0$. The column $(0,1)$ computes $Y = y$: both rows circled — the enabled-hold column, memory while $E = 1$, the two cells that legs 3 and 5 of the analysis walk came to rest on. The columns $(1,0)$ and $(1,1)$ both compute $Y = 1$: each circles $y = 1$ and leaves its $y = 0$ cell unstable, naming $1$ — set dominates in both, with or without the enable. Five circled cells, three unstable cells, and every one of the three names its next secondary in a single syllable.',
  },
  {
    kind: 'table',
    caption:
      'The stability ledger of the set-dominant cell — $4 \\times 2 = 8$ total states: 5 circled, 3 unstable, and every unstable cell names exactly one next secondary.',
    head: ['Input column $(S,E)$', 'Secondary $y$', 'Excitation $Y$', 'Verdict', 'What the circuit does'],
    rows: [
      ['$(0,0)$', '$0$', '$0$', 'stable — circled', 'rests at $y = 0$'],
      ['$(0,0)$', '$1$', '$0$', 'unstable', 'names next secondary $0$ — moves and rests'],
      ['$(0,1)$', '$0$', '$0$', 'stable — circled', 'holds 0 (enabled memory)'],
      ['$(0,1)$', '$1$', '$1$', 'stable — circled', 'holds 1 (enabled memory)'],
      ['$(1,0)$', '$0$', '$1$', 'unstable', 'names next secondary $1$ — moves and rests (set)'],
      ['$(1,0)$', '$1$', '$1$', 'stable — circled', 'rests at $y = 1$'],
      ['$(1,1)$', '$0$', '$1$', 'unstable', 'names next secondary $1$ — moves and rests (set dominates)'],
      ['$(1,1)$', '$1$', '$1$', 'stable — circled', 'rests at $y = 1$'],
    ],
  },
  {
    kind: 'para',
    text: 'The ledger’s second reading is temporal: the **unstable-cell walk**. Fundamental mode’s promises — only one input changes at a time, and only from a stable cell, 8.1’s two laws — mean that once an input change has landed the machine somewhere unstable, the input vector is frozen: it is the walker’s ground. The total state moves by changing only its secondary half. The unstable entry names exactly one next secondary; the machine goes there, re-tests $Y = y$, and either rests on a ring or takes another step. The flagship’s three walks are each one cell long: $((1,0), y = 0)$ steps to $y = 1$ and rests; $((1,1), y = 0)$ steps to $y = 1$ and rests; $((0,0), y = 1)$ steps down to $y = 0$ and rests. With several secondaries a walk can cross several cells — 8.2’s races are precisely the walks in which the crossing order matters — but the discipline never changes: the state changes, the input does not, until stability.',
  },
  {
    kind: 'para',
    text: 'One question of the ledger is asked per column, not per cell: the **oscillation audit**. Does this input column contain at least one circled cell? If it does, every walk inside the column has a resting place, and the worst the column can do is make the machine move first. If it does not, the column is a trapdoor: every visit leaves immediately, because stability is the only exit and the column offers none — the machine is an **oscillator**. This is 8.1’s witness returning with its proof in hand: hold $Y = xy’$ at $x = 1$ and the excitation collapses to $Y = y’$, which fails the test $Y = y$ on both rows; the two cells of the column point at each other, $y^+ = \\lnot y$, and the secondary toggles once per gate delay — a full cycle every two — for as long as power holds. The flagship’s audit comes back clean: $(0,0)$ owns its ring at $y = 0$, $(0,1)$ owns two, $(1,0)$ and $(1,1)$ own theirs at $y = 1$ — no oscillation anywhere in the flagship, the pinned verdict.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. the oscillation audit on both pinned circuits',
    steps: [
      'Take the two circuits side by side: the flagship set-dominant cell $Y = S + Ey$, and 8.1’s witness $Y = xy’$ with the input held at $x = 1$.',
      "So, compute each column's excitation: the flagship's four columns read $Y = 0$, $Y = y$, $Y = 1$, $Y = 1$; the witness's held column reads $Y = y'$ — an inverter fed its own output.",
      'Now, test every cell: the flagship fails $Y = y$ on exactly three cells — $((0,0), y = 1)$, $((1,0), y = 0)$, $((1,1), y = 0)$ — and passes on five; the witness fails on both rows of its column.',
      'Check the column audit: each flagship column owns at least one circled cell, so every unstable walk in the machine has a resting place; the witness’s column owns none at all.',
      'Hence the two verdicts: the flagship is a memory — every walk settles and the ledger is clean; the witness is an oscillator — no walk can end, and the secondary sings at the gate-delay period.',
      'Hence the analyst’s rule of order: circle cell by cell, then audit column by column — the per-cell test finds the walks, and only the per-column test can find the machine that never stops walking.',
    ],
    answer:
      'Every column of the flagship owns a stable state — no oscillation; the witness’s held column owns none — oscillation at the gate-delay period. The audit is one question per column: does a circled cell exist?',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The stability ledger law',
    text: 'Every unstable cell specifies exactly one next secondary — the excitation is single-valued, so an unstable entry names one destination, never a choice. During the resulting walk the input vector holds still; only the secondary half of the total state moves, cell by cell, until a circled cell ends the walk. And the oscillation audit is column-wide: a column that owns at least one circled cell ends every walk that enters it; a column that owns none is an oscillator — every visit leaves immediately, and the machine rings at the gate-delay period. Cell by cell, then column by column: that is the whole ledger.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Stability ledger',
        def: 'The accounting that extends a circled transition table with a verdict for every total state: each cell is either stable (circled, $Y = y$) or unstable with exactly one named next secondary.',
      },
      {
        term: 'Unstable-cell walk',
        def: 'The motion that follows an input change onto an unstable cell: the input vector holds still while the secondary alone changes, cell by cell, until the machine reaches a circled cell.',
      },
      {
        term: 'Oscillation audit',
        def: 'The per-column stability question: a column owning at least one circled cell ends every walk in it; a column owning none makes the machine an oscillator, ringing at the gate-delay period.',
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The stable-cell test',
    latex: 'Y = y',
    note: 'A total-state cell — one input column, one secondary row — is stable exactly when the excitation the logic computes equals the secondary the loop already holds; step 4 circles these, and a column containing no such cell is an oscillator.',
  },

  { kind: 'heading', text: 'Latches are the honest async subset' },

  {
    kind: 'para',
    text: 'Section 8.1 took a census of what fundamental-mode circuits actually get built as, and every entry on the list was a latch: the SR latch $Y = S + R’y$ with its double-stable memory column at $(S,R) = (0,0)$, and the gated D latch $Y = DE + yE’$. That is not a coincidence of notation; it is the honest statement of the relationship: **every latch is a fundamental-mode circuit** — feedback, delay memory, excitation and secondary, stable cells and unstable cells, the whole apparatus of this lesson — which means the six steps were never an exotic procedure. They are latch analysis, generalized. Run them on the gated D latch and watch the datasheet fall out of the census: label the feedback path ($Y$ the excitation, $y = Q$ the secondary), write the excitation $Y = DE + yE’$, and lay out $2^2 \\times 2^1 = 8$ total states — 4 columns $(D,E)$ crossed with 2 rows $y$.',
  },
  {
    kind: 'table',
    caption:
      'The gated D latch census — $2^2 \\times 2^1 = 8$ total states, 6 circled, 2 unstable; $E = 1$ writes $D$, $E = 0$ holds $y$ (8.1’s census, the 7.1 mux law without a clock).',
    head: ['Input column $(D,E)$', 'Excitation $Y$', 'Circled cells', 'Column verdict'],
    rows: [
      ['$(0,0)$', '$Y = y$', 'both rows — $y = 0$ and $y = 1$', 'hold: the loop keeps its bit'],
      ['$(0,1)$', '$Y = 0$', '$y = 0$', 'write 0: the $y = 1$ cell moves to $y = 0$'],
      ['$(1,0)$', '$Y = y$', 'both rows — $y = 0$ and $y = 1$', 'hold: the loop keeps its bit'],
      ['$(1,1)$', '$Y = 1$', '$y = 1$', 'write 1: the $y = 0$ cell moves to $y = 1$'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the census the way the datasheet does. The $E = 0$ columns — $(0,0)$ and $(1,0)$ — compute $Y = y$ on both rows and circle both: whatever the loop holds, it keeps, and the data line $D$ is not even listened to. The $E = 1$ columns compute $Y = D$: $(0,1)$ circles $y = 0$ and leaves $((0,1), y = 1)$ unstable, naming $0$ — write 0; $(1,1)$ circles $y = 1$ and leaves $((1,1), y = 0)$ unstable, naming $1$ — write 1. Six circled cells of eight, two unstable cells that are both one-step walks, and an audit that comes back clean. The structure should look familiar, too: the enable selects between the data path and the feedback path, exactly the 2-to-1 selection of 7.1’s mux law — $Y = DE + yE’$ is a mux wearing an enable, the strongest hint that this chapter and chapter 7 are one subject wearing two clocks, or rather one clock and none.',
  },
  {
    kind: 'para',
    text: 'Now the engineering warning, which is 6.1’s returning with its serial number visible. A level-sensitive latch is **transparent** while its enable is asserted — $E = 1$ makes $Y = D$, so the output follows the input through the gate delays — and that transparency is exactly what makes the latch the right tool for **temporary storage**: a level that arrives on its own schedule, with no clock to time an edge to, is captured by simply opening the door and closing it. But close the same element inside a feedback path and the transparency becomes a disease: while $E = 1$ the loop sees its own output come back around and writes on it again — once per gate delay, for exactly as long as the enable stays up. That is the race-around condition of 6.1, which is 8.1’s oscillator with a designer’s fingerprints on it. Hence the standing rule, in two halves: latches for temporary storage; never a latch alone in a feedback path.',
  },
  {
    kind: 'para',
    text: 'When feedback is the point — when you are building the register bank of 7.1 — the constructions of chapter 6 stand between the latch and its disease. The **master-slave pair** is two latches operated in opposite phases: while the master is transparent the slave holds, and while the slave is transparent the master holds, so no instant exists at which a signal can race clean through the pair — the loop’s view of itself is always broken somewhere. **Edge triggering** shrinks the transparent window to the edge itself: one sampling decision per edge, and a feedback window bounded to a single instant, so the level that caused the race-around can never stay asserted long enough to be seen twice. And **pulse-width discipline** is the same cure taken by hand: keep the enable narrower than the loop’s propagation delay, so the echo returns after the door has closed. All three are synchronous constructions for asynchronous diseases, and every one of them is the same move — bound the feedback window. This is the full circle of chapter 6, closed: 6.1 diagnosed the race-around in clocked clothing, 8.1 met the same law undressed, and the master-slave and edge-triggered registers of 6.3’s assignment orbits are precisely the bounded-window machines that survive it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The full circle of chapter 6',
    text: '6.1 met the race-around as a clocked annoyance: a level-triggered element toggling repeatedly inside one over-wide pulse. 8.1 then met the same law undressed — $y^+ = \\lnot y$, an inverter chasing its tail, no clock anywhere. And the constructions that ended the disease were synchronous all along: pulse-width discipline bounds the window by hand, the master-slave pair guarantees the loop never sees itself while enabled to act, and edge triggering shrinks the window to a single instant per edge. Every cure is one move — bound the feedback window. Chapter 8’s contribution is to show the disease whole; chapter 6’s was to sell the cure. Read together they close: the clocked machines of chapter 7 are built out of the asynchronous elements of chapter 8, wrapped in the bounded windows of chapter 6.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Level-sensitive latch',
        def: 'A storage element transparent while its enable is asserted: with $E = 1$ the excitation is $Y = D$ (output follows input); with $E = 0$ it is $Y = y$ (hold). Right for temporary storage; never alone in a feedback path.',
      },
      {
        term: 'Master-slave pair',
        def: 'Two level-sensitive latches operated in opposite phases: while the master is transparent the slave holds, and vice versa, so no instant exists at which a signal can pass clean through — 6.1’s cure for the race-around.',
      },
      {
        term: 'Edge-triggered element',
        def: 'A storage element whose transparent window is shrunk to the clock edge itself — one sampling decision per edge; the feedback window is bounded to an instant, so the loop can never see its own consequences.',
      },
    ],
  },

  { kind: 'heading', text: 'Close — analysis before design' },

  {
    kind: 'para',
    text: 'The discipline this lesson leaves you with is **analysis before design**. The six steps take any circuit with feedback — anyone else’s netlist, your own draft, an exam paper’s mystery cell — and return a machine you can interrogate: where it rests, where it moves, what it writes, whether it sings. Design runs the other direction, from a flow table to a realization, and 8.2 has already itemized its dangers: critical races that demand race-free assignment, essential hazards that demand delay ordering, static hazards that demand consensus covers. Nobody meets those duties who cannot first run this checklist cold — the same relationship 4.1’s six-step combinational discipline bears to combinational design, reborn one level up with the clock deleted. The flow table is the deliverable, and the circles are the contract: an entry you have not tested against $Y = y$ is a promise you have not made.',
  },
  {
    kind: 'para',
    text: 'Three doors open off this lesson. **Chapter 9 — programmable logic**: you will describe behavior in an HDL and hand it to the synthesis flow, and the tool will map, fit, time and audit — hazards covered, races checked — in machine time; but the transition-table reading stays yours, because the tool’s timing report is this lesson’s ledger in another typewriter, and a designer who cannot read it cannot argue with the tool either. **Computer organization — the arbiter**: two requesters, one resource, and no clock to serialize them; the arbiter’s analysis is a flow table, its metastability is 8.1’s oscillator seen from the protocol side, and its request-acknowledge handshakes are fundamental mode promoted to a protocol. **The GATE lens**: transition-table reading and stable-cell circling are repeat marks in the Digital Logic section — the exam hands you a table and asks for circles, counts, walks or an oscillator verdict, and every one of those questions is one line of this lesson’s law.',
  },
  {
    kind: 'list',
    items: [
      'Circle where $Y = y$ — the whole of step 4 is this one test, applied cell by cell.',
      'Count before you read: $n$ inputs and $m$ secondaries give $2^n \\times 2^m$ total states — the flagship’s $4 \\times 2 = 8$, the two-secondary example’s $4 \\times 4 = 16$.',
      'Read an unstable cell as a command: exactly one named next secondary, then move-and-settle — provided the column owns a ring.',
      'Audit every column: no circled cell anywhere in a column means an oscillator — $y^+ = \\lnot y$ at the gate-delay period.',
      'Trust a latch alone, never a latch in a loop: transparency is storage in the open and the race-around in a feedback path; the master-slave pair and edge triggering are the bounded-window cures.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — the table is the question',
    text: 'The recurring pattern: a transition table is handed over, and the asks are always drawn from this lesson. Circle the stable cells — the test is $Y = y$, and the trap is a double-stable column (the flagship’s $(0,1)$ circles two; the SR latch’s $(0,0)$ circles two): circle both or lose the memory row. Count the total states — $2^n \\times 2^m$ before reading a single entry, because a table with the wrong count was mistranscribed. Say what an unstable cell does — it names exactly one next secondary and settles, since its column owns a ring; the option that says “oscillates” is the planted distractor, reserved for the column that owns none. And the latch questions are this same analysis in small letters: $E = 1$ writes $D$, $E = 0$ holds, and no latch alone in a feedback path — 6.1’s warning is a repeat mark too.',
  },

  /* ================================================================== */
  /* THE QUIZ — V-DLD83, key [1, 2, 4, 0, 3]                             */
  /* ================================================================== */
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The set-dominant cell $Y = S + Ey$ sits at the total state $(S,E) = (0,0)$ with $y = 1$. What does the stability ledger say happens?',
        options: [
          'The column has no stable cell, so the circuit oscillates at the gate-delay period.',
          'The cell is unstable and names exactly one next secondary, $y = 0$ — the machine moves there and rests, because the column owns a circled cell.',
          'The cell holds $y = 1$ — this is the enabled-hold column.',
          'The cell is unstable and names the next secondary $y = 1$, so the machine re-enters the same cell forever.',
          'Both $y = 0$ and $y = 1$ are stable in this column — the memory column.',
        ],
        answer: 1,
        explain:
          "Correct — at $(0,0)$ the excitation reads $Y = 0 + 0 \\cdot 1 = 0$, which fails the test $Y = y$ on the row $y = 1$: the cell is unstable, and because the excitation is single-valued it names exactly one next secondary, $0$. The input vector holds still (fundamental mode changes inputs only from stable cells), the secondary alone falls to $y = 0$, and the landing cell $((0,0), y = 0)$ satisfies $Y = y$ — circled, at rest: the move-and-settle rule. Option 0 is the oscillator's diagnosis, but this column owns a stable cell at $y = 0$ — oscillation needs a column with none, like 8.1's $Y = xy'$ held at $x = 1$. Option 2 names the wrong column: the enabled-hold is $(0,1)$, where $Y = y$ on both rows; without the enable there is no hold, which is exactly leg 2 of the walk. Option 3 has the arithmetic backwards — the excitation reads 0, not 1, so the named secondary is 0. Option 4 describes the double-stable columns — the SR latch's $(0,0)$ and this cell's $(0,1)$ — not this one.",
      },
      {
        q: 'The oscillation audit asks one question of every input column of a transition table. Which question, and what answer condemns the circuit?',
        options: [
          'Does any cell of the column change value while the input is held? — a changing cell means oscillation.',
          'Does the column contain an unstable cell? — any unstable cell anywhere condemns the machine.',
          'Does the column contain at least one stable cell ($Y = y$)? — a column with none is an oscillator: every visit leaves immediately.',
          'Does the output $z$ depend on the inputs in that column? — dependence means oscillation.',
          'Does the column hold exactly one stable cell? — two stable cells in one column mean the machine rings.',
        ],
        answer: 2,
        explain:
          "Correct — the audit is per-column, not per-cell: stability is defined cell by cell ($Y = y$), but oscillation is a column property, because the unstable-cell walk stays inside one column while the input vector is frozen. A column that owns at least one circled cell gives every walk a resting place; a column that owns none — 8.1's witness $Y = xy'$ held at $x = 1$, where $Y = y'$ fails the test on both rows — leaves every visit immediately, and the secondary toggles at the gate-delay period: $y^+ = \\lnot y$ with nowhere to stop. Option 1 confuses the diagnosis: unstable cells are normal — the flagship owns three and never oscillates, because each sits in a column that also owns a ring. Option 0 invents a dynamical test; the table is static algebra, and the verdict is read off the rings, not off watching values move. Option 3 drags the output into it — outputs are step 6, functions of the state; they neither cause nor signal oscillation. Option 4 has it exactly backwards: two stable cells in one column is memory, not ringing — the SR latch's $(0,0)$ column and the flagship's $(0,1)$ column each hold two.",
      },
      {
        q: "Apply the six steps to the gated D latch $Y = DE + yE'$. At the total state $(D,E) = (1,1)$ with $y = 0$, what is the verdict?",
        options: [
          'The cell holds — the hold columns keep $Y = y$.',
          'The column has no stable cell, so the latch oscillates.',
          'The input pair $(1,1)$ is forbidden, exactly as in the SR latch.',
          'The cell is unstable and names the next secondary $y = 0$, so the machine settles at 0.',
          'The cell is unstable and names the next secondary $y = 1$, so the machine moves and rests — a clean write of 1, and the D latch owns no forbidden input.',
        ],
        answer: 4,
        explain:
          "Correct — with $E = 1$ the excitation collapses to $Y = D \\cdot 1 + y \\cdot 0 = D = 1$, which fails $Y = y$ on the row $y = 0$: unstable, naming exactly one next secondary, $1$. The input pair holds still, the secondary rises to $y = 1$, and the landing cell $((1,1), y = 1)$ is circled — the write of 1, one gate delay wide. Option 0 misremembers which columns hold: the hold columns are the $E = 0$ pair, $(0,0)$ and $(1,0)$, where $Y = y$ on both rows; with $E = 1$ the latch writes. Option 1 is the oscillator's verdict, but this column owns its ring at $y = 1$ — the audit passes. Option 2 imports the SR latch's disease: the forbidden pair belongs to $Y = S + R'y$ read in the two-output cross-coupled model of 6.1; the D latch decodes that pair into one input, so every column is honest — the 8-row census circles 6 of 8 cells and leaves no forbidden input. Option 3 has the arithmetic backwards — the excitation reads 1, so the named secondary is 1.",
      },
      {
        q: 'Why is a level-sensitive latch used for temporary storage but never closed alone in a feedback path — and what are the standard cures when feedback is unavoidable?',
        options: [
          "While the enable is high the loop would re-write itself every gate delay — 6.1's race-around; the cures are pulse-width discipline, the master-slave pair, and edge triggering.",
          'Latches are too slow to serve inside any sequential structure, so faster elements replace them.',
          'A latch cannot hold a level once its enable falls, so feedback starves it.',
          'Feedback paths need the cross-coupled NOR form, and NAND-based latches cannot loop.',
          'The enable dissipates too much power in a loop, so the clock saves energy.',
        ],
        answer: 0,
        explain:
          "Correct — this is 6.1's warning returning at async level: a level-sensitive element is transparent while its enable is asserted, so a latch closed inside a feedback loop sees its own output come back around and writes on it again, once per gate delay, for exactly as long as the enable stays up — the race-around condition, which is 8.1's oscillator with a designer's fingerprints on it. Alone, with no loop, the same transparency is a virtue: the latch captures a level that arrives on its own schedule — honest temporary storage. When feedback is unavoidable, the cures are 6.1's three, and all are synchronous answers to an asynchronous disease: pulse-width discipline bounds the window by hand, the master-slave pair never lets both elements be transparent at once, and edge triggering shrinks the window to the edge itself. Option 1 inverts the record — the latch is the fastest storage element we own; it is excluded from loops for correctness, not speed. Option 2 states the opposite of the truth: the hold begins exactly when the enable falls, since $E = 0$ gives $Y = y$. Option 3 invents a family restriction — 2.4's census built the same functions in every family, and both cross-coupled forms loop perfectly well; that is precisely the problem. Option 4 reaches for power, a real clocking cost but not the reason loops are forbidden — the loop is forbidden because it cannot stop writing.",
      },
      {
        q: 'The unstable-cell walk: from the moment an input change lands the machine on an unstable cell, what moves and what holds still?',
        options: [
          'The input vector changes again at once, steering the machine toward a stable column.',
          'Both halves of the total state change together — the machine jumps directly to its resting cell.',
          'Nothing moves — an unstable cell is a resting cell with a pessimistic name.',
          'The secondary alone changes, cell by cell, while the input vector holds still — the machine walks within one column until it reaches a circled cell.',
          'The output $z$ moves first and the secondary follows it.',
        ],
        answer: 3,
        explain:
          "Correct — fundamental mode's second promise (8.1's two laws) is that inputs change only while the circuit is stable, so once a change has landed, the input vector is frozen until the machine rests: the walk is a walk of the secondary half alone. Each unstable cell's entry names exactly one next secondary, the machine moves there, re-tests $Y = y$, and stops at the first circled cell — the flagship's three unstable cells each walk exactly one cell to their rings. Option 0 breaks the contract: a second input change launched before stability departs from a state with no name, and the flow table has no arrow for it. Option 1 double-counts: the input half of the total state is the walker's fixed ground, not part of the walk — only the designer moves inputs. Option 2 misreads the definition: unstable means $Y \\ne y$ — the loop is actively commanded to move, and it obeys. Option 4 inverts the data flow: outputs are step 6, functions of the state, and never lead it.",
      },
    ],
  },

  /* ================================================================== */
  /* THE EXERCISES                                                       */
  /* ================================================================== */
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Walk the set-dominant cell $Y = S + Ey$ through the five pinned legs, starting at rest at $(S,E) = (0,0)$ with $y = 0$: (i) pulse the set input, $(S,E) = (1,0)$; (ii) drop back to $(0,0)$; (iii) raise the enable with $S = 0$; (iv) pulse $(S,E) = (1,1)$; (v) return to $(0,1)$. Give the settled value of $y$ after each leg and name the two legs that hold.",
            solution: [
              'Take the rest state: at $(S,E) = (0,0)$ with $y = 0$ the excitation is $Y = 0 + 0 \\cdot y = 0 = y$ — a circled cell, so the machine is at rest and fundamental mode permits the first input change.',
              'So, leg (i): the input moves to $(1,0)$ with $y = 0$; now $Y = 1 + 0 \\cdot y = 1 \\ne 0$, the cell is unstable and names the next secondary $1$; the secondary alone moves, and at $((1,0), y = 1)$, $Y = 1 = y$ — settled at 1 (set).',
              'Now, leg (ii): back to $(0,0)$ carrying $y = 1$: $Y = 0 + 0 \\cdot 1 = 0 \\ne 1$ — unstable again, the secondary falls to $0$, and the machine rests at $y = 0$: no hold without the enable.',
              'Check leg (iii): at $(0,1)$ with $y = 0$: $Y = 0 + 1 \\cdot 0 = 0 = y$ — circled on arrival; the machine holds 0 with no move at all (the enabled-hold column).',
              'Now, leg (iv): pulse $(1,1)$ with $y = 0$: $Y = 1 + y = 1 \\ne 0$ — unstable, the secondary rises to $1$, and $((1,1), y = 1)$ is circled — set through the gate.',
              'Hence leg (v): back to $(0,1)$ carrying $y = 1$: $Y = y = 1$ — circled again; the machine holds 1 in the same column that held 0 in leg (iii) — the enabled memory, and the hold legs are (iii) and (v).',
            ],
            answer:
              'The legs settle at $y = 1, 0, 0, 1, 1$; legs (i), (ii) and (iv) move, legs (iii) and (v) hold — both holds in the enabled-hold column $(0,1)$.',
            figures: [
              {
                caption:
                  'the walk strip — the five pinned legs, one input move per leg, with the resting value ringed stable at the end of each leg',
                svg: dld83WalkSvg(),
              },
            ],
          },
          {
            q: 'Build the full stability ledger of $Y = S + Ey$: enumerate the 8 total states, mark the circled cells, give each unstable cell’s named next secondary, and run the oscillation audit on the four columns.',
            solution: [
              'Take the census shape first: 2 inputs and 1 secondary give $2^2 \\times 2^1 = 8$ total states — 4 input columns $(S,E)$ crossed with 2 secondary rows $y$.',
              'So, write the excitation per column: $(0,0)$ gives $Y = 0$; $(0,1)$ gives $Y = y$; $(1,0)$ gives $Y = 1$; $(1,1)$ gives $Y = 1$.',
              'Now, circle the stable cells: $(0,0)$ circled at $y = 0$ only; $(0,1)$ circled at both $y = 0$ and $y = 1$; $(1,0)$ and $(1,1)$ circled at $y = 1$ only — five rings of eight cells.',
              'Check the unstable cells: $((0,0), y = 1)$ names the next secondary $0$; $((1,0), y = 0)$ names $1$; $((1,1), y = 0)$ names $1$ — each unstable cell names exactly one next secondary, so each is a move, not a mystery.',
              'Hence the audit: each of the four columns owns at least one circled cell — $(0,0)$ at $y = 0$, $(0,1)$ at both rows, $(1,0)$ and $(1,1)$ at $y = 1$ — so no walk can be trapped, and the flagship never oscillates.',
            ],
            answer:
              '8 total states — 5 circled: $((0,0),0)$, $((0,1),0)$, $((0,1),1)$, $((1,0),1)$, $((1,1),1)$; 3 unstable cells naming next secondaries $0$, $1$, $1$; every column owns a ring, so the audit is clean — no oscillation.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Run the same audit on 8.1's witness $Y = xy'$ with the input held at $x = 1$. Show the audit fails, state what the machine does instead of settling, and give the one-line reason no delay adjustment can save it.",
            solution: [
              'Take the held column: with $x = 1$ the excitation collapses to $Y = y’$ — the loop is an inverter fed its own output.',
              'So, test the row $y = 0$: $Y = 1 \\ne 0$ — unstable, naming the next secondary $1$.',
              'Now, test the row $y = 1$: $Y = 0 \\ne 1$ — unstable, naming the next secondary $0$.',
              'Check the audit: the column owns zero circled cells — no row satisfies $Y = y$ — so every walk leaves immediately: the total states $(1,0)$ and $(1,1)$ point at each other in a closed two-cell cycle.',
              'Hence the machine never settles: the secondary toggles once per gate delay, $y^+ = \\lnot y$, a full cycle every two delays — and no delay value can save it, because a slower loop only rings slower; the defect is structural, and only a changed excitation — one that keeps a $y$ term alive, as $Y = S + R’y$ does — can make agreement possible.',
            ],
            answer:
              'The $x = 1$ column has no stable cell — $Y = y’$ fails on both rows — so the machine oscillates at the gate-delay period; the cure is structural (a $y$-keeping excitation), never a delay value.',
          },
          {
            q: "Run the six-step analysis on the gated D latch $Y = DE + yE'$: give the census shape, circle the stable cells, name the two unstable cells and their next secondaries, and read off the column verdicts.",
            solution: [
              'Take the census shape: 2 inputs $(D,E)$ and 1 secondary give $2^2 \\times 2^1 = 8$ total states — 4 columns crossed with 2 rows.',
              "So, write the excitation per column: $E = 0$ gives $Y = y$ on both $(0,0)$ and $(1,0)$; $E = 1$ gives $Y = D$, so $(0,1)$ gives $Y = 0$ and $(1,1)$ gives $Y = 1$.",
              'Now, circle: $(0,0)$ and $(1,0)$ circle both rows ($Y = y$ — hold); $(0,1)$ circles $y = 0$; $(1,1)$ circles $y = 1$ — six rings of eight.',
              'Check the unstable cells: $((0,1), y = 1)$ names the next secondary $0$ (write 0); $((1,1), y = 0)$ names $1$ (write 1) — both sit in columns that own their rings, so both are moves, not oscillations.',
              'Hence the column verdicts: $E = 1$ writes $D$ — the transparent columns; $E = 0$ holds $y$ — the memory columns; the latch is the 7.1 mux law without a clock, and the audit is clean — every column owns a ring.',
            ],
            answer:
              '8 total states — 6 circled (both rows of $(0,0)$ and $(1,0)$, plus $((0,1),0)$ and $((1,1),1)$); 2 unstable cells naming $0$ and $1$; $E = 1$ writes $D$, $E = 0$ holds.',
            figures: [
              {
                caption:
                  'the latch-subset panel — the 8-total-state census with its 6 rings, and the two uses: honest storage alone, the 6.1 race-around in a loop',
                svg: dld83LatchSubsetSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "The ledger on a double-stable column. Run the stability audit on the SR latch $Y = S + R'y$ (8.1's census): give each column's stable cells and unstable cells' named next secondaries, state the audit verdict, and explain why the $(1,1)$ column's honesty depends on the model.",
            solution: [
              'Take the census shape: 2 inputs $(S,R)$ and 1 secondary give $2^2 \\times 2^1 = 8$ total states — 4 columns crossed with 2 rows.',
              "So, evaluate per column: $(0,0)$ gives $Y = y$ — circled on both rows, the memory column; $(1,0)$ gives $Y = 1$ — circled at $y = 1$, with $((1,0), y = 0)$ naming $1$ (set); $(0,1)$ gives $Y = 0$ — circled at $y = 0$, with $((0,1), y = 1)$ naming $0$ (clear).",
              'Now, the $(1,1)$ column: $Y = 1 + 0 \\cdot y = 1$ — circled at $y = 1$, with $((1,1), y = 0)$ naming $1$; every column owns a ring, so the audit is clean: the single-output idealization never oscillates.',
              'Check the model’s honesty: the cross-coupled pair of 6.1 keeps two outputs, and on the $(1,1)$ input both outputs are driven low — the pair is no longer complementary; the single-output census hides this by reporting only the feedback variable, which is why $(1,1)$ is called forbidden: not because it rings (it does not), but because the two-output machine it models has no consistent pair to settle into.',
              'Hence the ledger’s honest scope: the audit answers oscillation questions for the single-output model; forbidden-input questions belong to the two-output model — the analysis must say which model it is reading.',
            ],
            answer:
              'Columns: $(0,0)$ circled on both rows (memory); $(1,0)$ circled at $y = 1$; $(0,1)$ circled at $y = 0$; $(1,1)$ circled at $y = 1$ in the single-output idealization — the audit is clean, no oscillation; the $(1,1)$ pair is forbidden in the two-output cross-coupled model, where both outputs are driven low.',
          },
          {
            q: 'The full-circle question. A designer must store a level that arrives on its own schedule (no clock is available at the sensor), and later must build a clocked register bank from level-sensitive latches. Explain (a) why the latch is the right tool for the first job, (b) why the same latch may not be closed alone in a feedback path, and (c) how the master-slave and edge-trigger constructions let clocked registers use latches anyway — naming the async disease each construction cures.',
            solution: [
              'Take (a): the sensor’s level arrives on its own schedule, so nothing can time a sampling edge to it — but a level-sensitive latch needs no edge: while $E = 1$ the excitation is $Y = D$ (the latch follows the level), and when $E$ falls the excitation becomes $Y = y$ (the loop holds) — the six-step census of this lesson, read as a datasheet.',
              'So, (b): close that same element inside a feedback loop with the enable held high, and the loop re-writes itself once per gate delay — 6.1’s race-around, which is 8.1’s oscillator with a designer’s fingerprints on it; the audit’s diagnosis is the same at both scales: a loop whose excitation keeps answering its own consequences.',
              'Now, (c), the master-slave cure: two latches in opposite phases — while the master is transparent the slave holds, and while the slave is transparent the master holds; no instant exists at which a signal can race clean through, so the loop’s view of itself is always broken — the race-around is cured by construction.',
              'Check (c), the edge-trigger cure: shrink the transparent window to the edge itself, and the feedback window is bounded to one instant per edge — the level that caused 6.1’s disease can never stay asserted long enough to be seen twice.',
              'Check the pulse-width cure, for completeness: bound the window by hand — keep the enable narrower than the loop’s propagation delay, so the echo returns after the door has closed.',
              'Hence the full circle of chapter 6: the constructions that saved the clocked machines — master-slave, edge triggering — are the synchronous answers to the asynchronous diseases this chapter audits by hand; the register bank of 7.1 stands on latches precisely because the constructions guarantee no latch is ever transparent into a loop that can see itself.',
            ],
            answer:
              '(a) transparency plus hold is storage without an edge; (b) transparency in a loop is the race-around — the oscillator, man-made; (c) master-slave breaks the loop’s self-view by phases, edge triggering bounds it to the edge — 6.1’s cures are the sync answers to the async diseases.',
            figures: [
              {
                caption:
                  'the bottom panels — the honest use (a latch alone, temporary storage) against the forbidden use (a latch in a feedback loop, the 6.1 race-around), with the three cures listed',
                svg: dld83LatchSubsetSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
