import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG helpers — DLD slate palette, file-local (part B copy)          */
/* ------------------------------------------------------------------ */

function tx13b(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13b(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13b(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13b(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE ABSORPTION PANEL — two change events, two directions of absorption.
 * Left: a storage change rises from the internal level and is absorbed by
 * physical data independence. Right: a conceptual recombination rises and
 * is absorbed by logical data independence as the view layer is redefined.
 */
export function db13IndependencesSvg(): string {
  const p: string[] = []
  // Column headers
  p.push(tx13b(195, 30, 'a storage change · absorbed below', '#1e293b', 13.5, 700, 'middle', false))
  p.push(tx13b(585, 30, 'a schema change · absorbed above', '#1e293b', 13.5, 700, 'middle', false))
  // Left column — external box13b
  p.push(box13b(24, 44, 342, 84, '#2563eb', '#e2e8f0'))
  p.push(tx13b(36, 66, 'external — the views', '#2563eb', 12.5, 700))
  p.push(tx13b(36, 88, 'payroll_view (name, salary)', '#334155', 12))
  p.push(tx13b(36, 106, 'dept_view (name, dept_name)', '#334155', 12))
  p.push(tx13b(36, 124, 'unchanged', '#059669', 12, 700))
  // Left column — logical band, idle
  p.push(box13b(24, 136, 342, 48, '#94a3b8', 'none', 24, 'stroke-dasharray="6 4"'))
  p.push(tx13b(195, 166, 'logical data independence — idle today', '#94a3b8', 12, 400, 'middle', false))
  // Right column — external box13b
  p.push(box13b(414, 44, 342, 84, '#2563eb', '#e2e8f0'))
  p.push(tx13b(426, 66, 'external — the views', '#2563eb', 12.5, 700))
  p.push(tx13b(426, 88, 'payroll_view — REDEFINED over the join', '#d97706', 12, 700))
  p.push(tx13b(426, 106, 'dept_view — REDEFINED', '#d97706', 12, 700))
  p.push(tx13b(426, 124, 'screens unchanged', '#059669', 12, 700))
  // Right column — logical band, fired
  p.push(box13b(414, 136, 342, 48, '#7c3aed', '#7c3aed', 24, 'fill-opacity="0.1"'))
  p.push(tx13b(585, 157, 'LOGICAL DATA INDEPENDENCE', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13b(585, 177, 'the view layer absorbs it', '#334155', 12, 400, 'middle'))
  // Right column — rising change into the fired band
  p.push(arrow13b(480, 208, 480, 192, '#d97706', 2))
  p.push(ln13b(472, 186, 488, 186, '#dc2626', 2))
  p.push(tx13b(496, 206, 'the change rises · absorbed here', '#94a3b8', 12, 400, 'start', false))
  // Conceptual boxes
  p.push(box13b(24, 212, 342, 88, '#059669', '#e2e8f0'))
  p.push(tx13b(36, 234, 'conceptual — the logical whole', '#059669', 12.5, 700))
  p.push(tx13b(36, 256, 'instructor (ID, name, dept_name, salary)', '#334155', 12))
  p.push(tx13b(36, 276, 'unchanged — the reorganization never arrives', '#334155', 12))
  p.push(tx13b(36, 296, '0 definitions rewritten', '#059669', 12, 700))
  p.push(box13b(414, 212, 342, 88, '#d97706', '#e2e8f0'))
  p.push(tx13b(426, 234, 'conceptual — the logical whole', '#059669', 12.5, 700))
  p.push(tx13b(426, 256, 'instructor recombined:', '#d97706', 12.5, 700))
  p.push(tx13b(426, 276, 'instructor_core + instructor_pay', '#d97706', 12, 700))
  p.push(tx13b(426, 296, '2 relations where there was 1', '#334155', 12))
  // Band row 2 — left fired (physical), right idle
  p.push(box13b(24, 300, 342, 48, '#7c3aed', '#7c3aed', 24, 'fill-opacity="0.1"'))
  p.push(tx13b(195, 321, 'PHYSICAL DATA INDEPENDENCE', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13b(195, 341, 'absorbs the rising change', '#334155', 12, 400, 'middle'))
  p.push(box13b(414, 300, 342, 48, '#94a3b8', 'none', 24, 'stroke-dasharray="6 4"'))
  p.push(tx13b(585, 330, 'physical data independence — mapping regenerated', '#94a3b8', 12, 400, 'middle', false))
  // Left column — rising change into the fired band
  p.push(arrow13b(90, 372, 90, 356, '#d97706', 2))
  p.push(ln13b(82, 350, 98, 350, '#dc2626', 2))
  p.push(tx13b(106, 370, 'the change rises · absorbed here', '#94a3b8', 12, 400, 'start', false))
  // Internal boxes
  p.push(box13b(24, 376, 342, 92, '#64748b', '#e2e8f0'))
  p.push(tx13b(36, 398, 'internal — the physical files', '#64748b', 12.5, 700))
  p.push(tx13b(36, 420, '+ a new index on ID', '#d97706', 12.5, 700))
  p.push(tx13b(36, 440, 'the record file reorganized', '#d97706', 12))
  p.push(tx13b(36, 460, 'the only level touched', '#1e293b', 12))
  p.push(box13b(414, 376, 342, 92, '#64748b', '#e2e8f0'))
  p.push(tx13b(426, 398, 'internal — the physical files', '#64748b', 12.5, 700))
  p.push(tx13b(426, 420, 'storage re-laid for 2 relations', '#334155', 12))
  p.push(tx13b(426, 440, 'records, paths, index regenerated', '#334155', 12))
  p.push(tx13b(426, 460, 'consequence, not cause', '#1e293b', 12))
  // Verdicts and footer
  p.push(tx13b(195, 502, '0 views redefined · 0 screens rewritten', '#059669', 12.5, 700, 'middle', false))
  p.push(tx13b(585, 502, '2 views redefined · 0 screens rewritten', '#d97706', 12.5, 700, 'middle', false))
  p.push(tx13b(390, 536, 'both events are named for the level that changes — and each protects the level above it', '#334155', 12.5, 400, 'middle', false))
  return `<svg viewBox="0 0 780 556" role="img" aria-label="The absorption panel. Left: an internal storage change — a new index on ID and a reorganized record file — rises and is absorbed by physical data independence; the conceptual schema and the views are unchanged. Right: a conceptual recombination — instructor split into instructor_core and instructor_pay — rises and is absorbed by logical data independence; the 2 views are redefined and the screens stay unchanged."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part B: the two data independences                      */
/* ------------------------------------------------------------------ */

export const blocks13b: Block[] = [
  {
    kind: 'heading',
    text: 'The two data independences',
  },
  {
    kind: 'para',
    text: 'Set the ladder on the desk and ask the only engineering question it exists to answer: what happens when a description changes? Two kinds of change can arrive, one at each joint of the ladder, and the architecture promises a different protection for each. Physical data independence is the property that the internal schema may change without forcing any change in the conceptual schema. Logical data independence is the property that the conceptual schema may change without breaking the external views — the view layer absorbs the change, reissuing view definitions so that what the screens receive stays stable. Read the two definitions again and notice the grammar: each is named for the level that changes, and each protects the level above it. That direction is the whole content of the definitions, and losing it is the standard examination error.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two independences, pinned',
    text: 'Logical data independence — the conceptual schema changes without breaking the external views; the recombined relation is the standing example, and the view layer absorbs it. Physical data independence — the internal schema changes without breaking the conceptual schema; a new index and a reorganized file are the standing examples, and the conceptual-to-internal mapping absorbs them. One further phrasing you will meet in the literature: application programs are said to exhibit physical data independence when they do not depend on the physical schema — when they never mention storage, no rewrite is owed when storage changes.',
  },
  {
    kind: 'para',
    text: 'The word doing the work in both definitions is absorbs, and it is worth slowing down over. When the internal level changes, nothing above edits its descriptions: the conceptual-to-internal mapping is regenerated to point at the new storage, and the conceptual schema — instructor with its 4 columns — is untouched. When the conceptual level changes, the external views are redefined over the new shape, and the application screens above them are untouched. In both cases the change is real, the work is real, and the pain stops at a mapping. An absorbed change is not a denied change: the storage really was re-laid, the relation really was recombined. What the mapping denies is the propagation — the obligation of every other level to rewrite itself because one level moved.',
  },
  {
    kind: 'figure',
    caption: 'The absorption panel. Left: a storage change — a new index on ID, a reorganized record file — rises from the internal level and is absorbed by physical data independence; the conceptual schema and both views are unchanged, and the verdict is 0 views redefined, 0 screens rewritten. Right: a conceptual recombination — instructor split into instructor_core and instructor_pay — rises and is absorbed by logical data independence; the 2 views are redefined over the new shape while the screens stay unchanged.',
    svg: db13IndependencesSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the left-hand panel of the figure. The administrator adds a second index on ID, reorganizes the record file, perhaps changes how a field is encoded — all internal-level work, performed for performance, done in an afternoon. The conceptual schema has no index column, no file name and no encoding in it anywhere; there is literally nothing there to change. The external views stand one level further up, defined over the conceptual schema and not over its realization, so they are doubly safe. What was regenerated: one mapping, rebuilt by the engine. What was rewritten by hand: nothing. That is the everyday miracle of the architecture, and live databases perform it constantly — every index ever added for a slow query is this exact walk.',
  },
  {
    kind: 'para',
    text: 'Now walk the right-hand panel. A redesign arrives: instructor is recombined into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary) — perhaps for administrative reasons, perhaps as an early step of a normalization the design chapters will justify. The conceptual schema has genuinely changed shape: 2 relations where there was 1. Every view defined over the old shape must be reissued: payroll_view becomes the join of the 2 new relations projected back to (name, salary), and dept_view a projection of instructor_core — the join itself is the Mathematics shelf’s to formalize; here we need only the idea of matching rows on the shared ID. The screens above the views are untouched — unchanged code, unchanged columns. The recombination was absorbed by the view layer, which is exactly what logical data independence promises, and all it promises: the protection stops at the screens, not at the view definitions.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the insulation — two change tickets, one database',
    steps: [
      'Take two tickets on one database. Ticket A: add a second index on ID and reorganize the record file. Ticket B: recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary) — 2 relations where there was 1.',
      'So, ticket A is internal-level work only. The conceptual schema — instructor with its 4 columns — is untouched; the external views payroll_view and dept_view are untouched; the conceptual-to-internal mapping is regenerated to point at the new storage. Price: 0 rewrites above the internal level. That is physical data independence.',
      'Now, ticket B changes the conceptual schema — the logical whole has a new shape. The 2 views defined over instructor no longer resolve as written: payroll_view must be reissued as the join of the 2 new relations projected to (name, salary), and dept_view likewise over instructor_core. Price: 2 view definitions rewritten — and 0 application screens rewritten, because the view layer absorbed the recombination. That is logical data independence.',
      'Check the asymmetry in the ledger: ticket A costs internal work and nothing else; ticket B costs internal regeneration as a consequence, plus 2 redefinitions at the external level, plus design judgment — a recombination is engineering, not clerical work.',
      'Hence the census: physical independence fires everyday and costs little; logical independence fires rarely and costs a careful afternoon. Both are priced in rewrites, never in bytes.',
    ],
    answer: 'Ticket A: 0 rewrites above the internal level. Ticket B: 2 views redefined, 0 screens rewritten.',
  },
  {
    kind: 'table',
    caption: 'The two independences, contrasted by the census questions.',
    head: ['question', 'logical data independence', 'physical data independence'],
    rows: [
      ['which level changes?', 'the conceptual — the logical whole', 'the internal — the physical files'],
      ['which level is protected?', 'the external views', 'the conceptual schema'],
      ['typical trigger', 'a recombined relation', 'a new index, a reorganized file'],
      ['who absorbs the change?', 'the view layer, by reissuing definitions', 'the conceptual-to-internal mapping'],
      ['how often it fires', 'rarely — the spine is stable', 'everyday — the tuning routine'],
      ['what it costs above', '2 view redefinitions in our walk', '0 rewrites, 0 redefinitions'],
    ],
  },
  {
    kind: 'para',
    text: 'The table’s last two rows hide the deepest lesson: the two independences are not symmetric in cost, and the next section’s census is about that asymmetry. Physical independence is cheap because the internal schema has no clientele — no application reads it, no user sees it; it exists to be swapped, and one conceptual schema has many possible internal realizations, so exchanging one realization for another is routine. Logical independence is dear because the conceptual schema is the load-bearing wall: applications are written against it, so a recombined relation rewrites contracts even when the view layer catches most of the blow. The industry’s habits confess the same asymmetry — logical schemas have always been changed seldom and gravely, physical ones often and casually.',
  },
  {
    kind: 'para',
    text: 'The database administrator’s job description, as the reference literature writes it, names both halves of this section. The administrator creates the original database schema, and later alters the physical organization to reflect the changing needs of the organization or to improve performance. Read that as: authorized to change the physical at will, careful with the logical. The two independences were built for exactly that person — they make the everyday half of the job (a new index, a re-laid file) a private matter between the administrator and the engine, and they make the rare half (a redesign of the logical whole) a planned event whose blast radius the view layer contains.',
  },
  {
    kind: 'derivation',
    title: 'The transitivity of insulation',
    statement: 'If the external views are insulated from the conceptual schema, and the conceptual schema is insulated from the internal schema, then the external views are insulated from the internal schema.',
    steps: [
      {
        label: 'Take',
        explanation: 'take any external view V — payroll_view, say — and any internal-level change, such as dropping and rebuilding the index on ID.',
      },
      {
        label: 'So,',
        explanation: 'physical data independence holds: the conceptual schema instructor(ID, name, dept_name, salary) — the definition V is written against — is untouched by the rebuild.',
      },
      {
        label: 'Now,',
        explanation: 'because the conceptual schema is unchanged, the definition of V still resolves exactly as before; nothing in the external level owes a rewrite.',
      },
      {
        label: 'Check',
        explanation: 'the only artifact that changed is the conceptual-to-internal mapping, regenerated by the engine — and no view consults that mapping directly; views are defined over the conceptual schema only.',
      },
      {
        label: 'Hence',
        explanation: 'the internal change never reaches the view: insulation composes, shield behind shield.',
      },
    ],
    result: 'Hence an internal-level change is invisible at the screen — insulation composes: the external level sits behind two shields, and the conceptual sits behind one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The recitation trap',
    text: 'The memorized couplet “logical means the logical level changes, physical means the physical level changes” happens to be true and is still a trap, because the hard question does not ask which level changes — it asks which level is protected, or who absorbs, or which direction. Recite instead: internal → conceptual is physical; conceptual → external is logical; each is named for the mover and shields the level above. And in the strict definition, physical data independence protects the conceptual schema — the screens benefit only through the transitivity just derived, so an option that says “physical data independence protects the views” is a half-truth dressed as a definition.',
  },
  {
    kind: 'para',
    text: 'Two independences, two directions, two very different frequencies. Which one actually fires in a working week is not a coin flip — the census has a firm answer, and it opens the next section. Before that, fix the ledger from this one: the two definitions, their directions, the absorber in each case, and the transitivity dividend. The quiz and the exercises at the end of the lesson will bill you for all of them.',
  },
]
