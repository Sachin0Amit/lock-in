import type { Block } from '../../../src/data/library/types'

/* Seat 4.3 — “Expressions: Infix, Prefix, Postfix — Stacks at Work”.
   Part C: the LAST third — the single-scan census, the GATE lens, the
   ch.5 doorstep, then the quiz (key [0, 2, 4, 4, 1]) and the exercises
   (L1/L2/L3), with the two SOLUTION builders ds43ShuntingTraceSvg()
   (the siding + output at every move of the 104 conversion) and
   ds43SecondFareSvg() (the 64 evaluation, the × firing first)
   (pins C04–C10, R05). */

/* ------------------------------------------------------------------ */
/* THE SHUNTING TRACE (solution figure) — the siding (operator stack)  */
/* and the departing output after each of the eight moves that walk   */
/* ( 40 + 12 ) × 2 through the yard to 40 12 + 2 ×.                    */
/* ------------------------------------------------------------------ */
function ds43ShuntingTraceSvg(): string {
  const W = 940
  const H = 340
  const colX = 120
  const colW = 101

  const moves: {
    token: string
    kind: 'paren' | 'operand' | 'operator' | 'end'
    siding: string[] // bottom … top
    output: string
    move: string
  }[] = [
    { token: '(', kind: 'paren', siding: ['('], output: '(empty)', move: 'push (' },
    { token: '40', kind: 'operand', siding: ['('], output: '40', move: 'out: 40' },
    { token: '+', kind: 'operator', siding: ['(', '+'], output: '40', move: 'push +' },
    { token: '12', kind: 'operand', siding: ['(', '+'], output: '40 12', move: 'out: 12' },
    { token: ')', kind: 'paren', siding: [], output: '40 12 +', move: 'pops the +' },
    { token: '×', kind: 'operator', siding: ['×'], output: '40 12 +', move: 'push ×' },
    { token: '2', kind: 'operand', siding: ['×'], output: '40 12 + 2', move: 'out: 2' },
    { token: 'end', kind: 'end', siding: [], output: '40 12 + 2 ×', move: 'flush ×' },
  ]

  const plate = (cx: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + (cx - 20) + '" y="' + y + '" width="40" height="16" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
    '<text x="' + cx + '" y="' + (y + 12) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'

  let cols = ''
  for (let i = 0; i < moves.length; i++) {
    const m = moves[i]
    const cx = colX + i * colW + colW / 2

    // the token chip
    const tw = Math.max(26, m.token.length * 10 + 14)
    if (m.kind === 'operator') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + m.token + '</text>'
    } else if (m.kind === 'paren') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">' + m.token + '</text>'
    } else if (m.kind === 'end') {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + m.token + '</text>'
    } else {
      cols +=
        '<rect x="' + (cx - tw / 2) + '" y="74" width="' + tw + '" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + cx + '" y="90.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + m.token + '</text>'
    }

    // the siding — an open-top box holding up to two plates
    cols +=
      '<line x1="' + (cx - 24) + '" y1="112" x2="' + (cx - 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (cx - 24) + '" y1="168" x2="' + (cx + 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (cx + 24) + '" y1="112" x2="' + (cx + 24) + '" y2="168" stroke="#94a3b8" stroke-width="1.4"/>'
    for (let k = 0; k < m.siding.length; k++) {
      const v = m.siding[k]
      const py = 168 - 4 - 16 - k * 18
      if (v === '(') {
        cols += plate(cx, py, v, '#e2e8f0', '#d97706', '#d97706')
      } else {
        cols += plate(cx, py, v, '#2563eb', '#2563eb', '#ffffff')
      }
    }

    // the departing output after the move
    const outInk = m.output === '(empty)' ? '#94a3b8' : '#059669'
    cols += '<text x="' + cx + '" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="' + outInk + '">' + m.output + '</text>'

    // the move, named
    cols += '<text x="' + cx + '" y="266" text-anchor="middle" font-size="12" fill="#334155">' + m.move + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The shunting-yard trace of the 104 fare, move by move. Move one pushes the opener. Move two sends 40 out. Move three pushes the plus over the opener. Move four sends 12 out. Move five, the closer pops the plus to the output, leaving 40 12 plus, and discards the opener. Move six pushes the multiply on the empty siding. Move seven sends 2 out. Move eight, the end flush, pops the multiply last: the output 40 12 plus 2 multiply." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The shunting-yard trace — ( 40 + 12 ) × 2, move by move</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">The siding (operator stack) and the output after each of the eight moves; the closer pops the held + — the walk’s pivot at move five.</text>' +
    '<text x="14" y="88" font-size="12" font-weight="700" fill="#64748b">the token</text>' +
    '<text x="14" y="146" font-size="12" font-weight="700" fill="#64748b">the siding</text>' +
    '<text x="14" y="226" font-size="12" font-weight="700" fill="#64748b">the output</text>' +
    '<text x="14" y="266" font-size="12" font-weight="700" fill="#64748b">the move</text>' +
    '<line x1="120" y1="102" x2="930" y2="102" stroke="#e2e8f0" stroke-width="1"/>' +
    '<line x1="120" y1="182" x2="930" y2="182" stroke="#e2e8f0" stroke-width="1"/>' +
    '<line x1="120" y1="240" x2="930" y2="240" stroke="#e2e8f0" stroke-width="1"/>' +
    cols +
    '<text x="40" y="302" font-size="12" fill="#334155">The + rides the siding from move three to five — held behind the amber opener, released only by the closer: the override as stack discipline.</text>' +
    '<text x="40" y="322" font-size="12" fill="#64748b">The × arrives to an empty siding and parks; the end-flush pops it last, so the departing train ends 40 12 + 2 ×.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SECOND FARE (solution figure) — the operand stack of            */
/* 40 12 2 × + drawn at every step: three plates waiting, the ×        */
/* collapse to 24, the + collapse to 64 — the amber badge marking      */
/* the deepest moment.                                                 */
/* ------------------------------------------------------------------ */
function ds43SecondFareSvg(): string {
  const W = 940
  const H = 400
  const panelY = 76
  const panelH = 240
  const panelW = 160

  const steps: {
    n: number
    token: string
    op: boolean
    stack: string[] // bottom … top
    action: string[]
    badge: 'none' | 'deepest' | 'fare'
  }[] = [
    { n: 1, token: '40', op: false, stack: ['40'], action: ['push 40'], badge: 'none' },
    { n: 2, token: '12', op: false, stack: ['40', '12'], action: ['push 12'], badge: 'none' },
    { n: 3, token: '2', op: false, stack: ['40', '12', '2'], action: ['push 2'], badge: 'deepest' },
    { n: 4, token: '×', op: true, stack: ['40', '24'], action: ['× pops 2 and 12', 'pushes 24'], badge: 'none' },
    { n: 5, token: '+', op: true, stack: ['64'], action: ['+ pops 24 and 40', 'pushes 64'], badge: 'fare' },
  ]

  const plate = (x: number, y: number, label: string, fill: string, stroke: string, ink: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="62" height="22" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + (x + 31) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + label + '</text>'

  const pill = (cx: number, y: number, label: string, fill: string): string => {
    const w = Math.round(label.length * 6.6 + 26)
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let panels = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const px = 40 + i * 172
    const cx = px + 80

    panels +=
      '<rect x="' + px + '" y="' + panelY + '" width="' + panelW + '" height="' + panelH + '" rx="6" fill="none" stroke="#94a3b8" stroke-width="1"/>'

    panels +=
      '<circle cx="' + (px + 24) + '" cy="100" r="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 24) + '" y="104.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.n + '</text>'

    const tw = Math.max(26, s.token.length * 10 + 16)
    if (s.op) {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#2563eb" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + s.token + '</text>'
    } else {
      panels +=
        '<rect x="' + (cx + 18 - tw / 2) + '" y="88" width="' + tw + '" height="26" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="' + (cx + 18) + '" y="105.5" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + s.token + '</text>'
    }

    const boxX = px + 45
    const boxTop = 128
    const boxBottom = 214
    panels +=
      '<line x1="' + boxX + '" y1="' + boxTop + '" x2="' + boxX + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + boxX + '" y1="' + boxBottom + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<line x1="' + (px + 115) + '" y1="' + boxTop + '" x2="' + (px + 115) + '" y2="' + boxBottom + '" stroke="#94a3b8" stroke-width="1.4"/>'

    for (let k = 0; k < s.stack.length; k++) {
      const v = s.stack[k]
      const py = boxBottom - 6 - 22 - k * 24
      if (v === '64') {
        panels += plate(px + 49, py, v, '#059669', '#059669', '#ffffff')
      } else if (v === '24') {
        panels += plate(px + 49, py, v, '#e2e8f0', '#059669', '#059669')
      } else {
        panels += plate(px + 49, py, v, '#e2e8f0', '#94a3b8', '#1e293b')
      }
    }

    const topPlateMid = boxBottom - 6 - 22 - (s.stack.length - 1) * 24 + 11
    panels +=
      '<line x1="' + (px + 112) + '" y1="' + topPlateMid + '" x2="' + (px + 118) + '" y2="' + topPlateMid + '" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + (px + 121) + '" y="' + (topPlateMid + 4) + '" font-size="12" fill="#64748b">top</text>'

    for (let j = 0; j < s.action.length; j++) {
      panels +=
        '<text x="' + cx + '" y="' + (236 + j * 18) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.action[j] + '</text>'
    }

    if (s.badge === 'deepest') {
      panels += pill(cx, 274, 'deepest · 3 plates', '#d97706')
    } else if (s.badge === 'fare') {
      panels += pill(cx, 274, 'the fare · 64', '#059669')
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The evaluation walk of the second postfix form, forty twelve two multiply plus. Step one pushes forty. Step two pushes twelve. Step three pushes two — three plates standing, the deepest moment, marked in amber. Step four: the multiply pops two and twelve and pushes twenty-four. Step five: the plus pops twenty-four and forty and pushes sixty-four — the fare standing alone." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The second fare — 40 12 2 × + on the operand stack</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">All three numbers wait first: the × pops 2 and 12 and pushes 24; the + pops 24 and 40 and pushes 64 — the fare 64.</text>' +
    panels +
    '<text x="40" y="344" font-size="12" fill="#334155">The deepest moment is move three — three plates standing: the × finds both its operands waiting, one of them two plates below the top.</text>' +
    '<text x="40" y="364" font-size="12" fill="#64748b">The precedence is baked into the order: the × fires first here, the + fired first in the sibling — the machine consulted no tier table.</text>' +
    '</svg>'
  )
}

export const blocks43c: Block[] = [
  { kind: 'heading', text: 'The single-scan census, and the road forward' },

  {
    kind: 'para',
    text: 'What did the two walks cost? The census is the chapter’s cleanest number. Take the 104 fare’s train, $40~12~+~2~\\times$, and count: five tokens, and every one of them is touched exactly once. The 40 is read and pushed; the 12 is read and pushed; the $+$ is read, pops twice and pushes once; the 2 is read and pushed; the $\\times$ is read, pops twice and pushes once; the walk ends. No token is ever re-read, no token is skipped, no look-ahead peers past the current token, and nothing scans backwards to find a mark it passed. One pass, $n$ tokens, $O(n)$ — and this is not a property of the fare but of the form: any well-formed postfix train, of any length, evaluates in exactly one single scan.',
  },

  {
    kind: 'para',
    text: 'The discipline is what removes the re-scan, and it is worth saying precisely how. A machine handed raw infix faces two questions at every operator: which pair do I claim, and where is my matching parenthesis if I have one — and both questions, answered by scanning, cost look-ahead or a second pass: find the highest-tier operator, evaluate its pair, then hunt the next, or dive to the innermost bracket and climb back out. Postfix has already answered both questions before the machine starts, because the yard wrote the answers into the order of the tokens: the pair is always the two freshest plates, and there are no brackets to match because none exist. What carries the memory of unfinished work is the stack — the pending left operand waits on a plate while the right operand is still being read, and last-in-first-out serving is exactly the order the pending work must be resumed in. The notation pays the bookkeeping cost up front, at conversion time, and the evaluation collects it as a single pass.',
  },

  {
    kind: 'derivation',
    title: 'The single-scan census for 40 12 + 2 ×',
    statement: 'Count the work the evaluation walk does on the 104 fare’s postfix train, token by token, and total the stack’s moves.',
    steps: [
      {
        label: 'The token census',
        formula: 'n = 3 + 2 = 5',
        explanation: 'Three operands (40, 12, 2) and two operators ($+$, $\\times$): five tokens, each touched exactly once — the pass is single by construction.',
      },
      {
        label: 'The push census',
        formula: '3 + 2 = 5 \\text{ pushes}',
        explanation: 'Three operand pushes — the 40, the 12 and the 2 — plus one result push per operator: the 52 and the 104. Every push is one $O(1)$ verb.',
      },
      {
        label: 'The pop census',
        formula: '2 \\times 2 = 4 \\text{ pops}',
        explanation: 'Each operator pops exactly two plates: the $+$ pops 12 and 40, the $\\times$ pops 2 and 52. Four pops, each $O(1)$, never reaching the spring base.',
      },
      {
        label: 'The census total',
        formula: '5 + 4 = 9 \\text{ stack moves}',
        explanation: 'Nine moves of the open end for five tokens — and the general law is visible in the counting: $k$ operands mean $k - 1$ operators, so the plates fall from $k$ to exactly one, the fare.',
      },
    ],
    result: 'One pass, five tokens, nine $O(1)$ stack moves — the evaluation is $O(n)$, and no token is ever re-read: the single-scan census.',
  },

  {
    kind: 'formula',
    name: 'The single-scan law',
    latex: '\\text{one pass} \\; = \\; n \\text{ tokens} \\times 1 \\text{ touch each} \\; = \\; O(n)',
    note: 'The evaluation reads the train once, left to right: one push per operand, two pops and one push per operator. The census counts touches, and the touches never outnumber the tokens.',
  },

  {
    kind: 'para',
    text: 'The same census prices the conversion. The shunting yard reads the infix stream once, left to right, one siding push or one output append per token — plus, for each operator, the tier-clearing pops whose total still never exceeds the number of operators pushed, since every operator is popped exactly once wherever it goes. One pass in, one pass out: the whole discipline — parentheses, tiers, tiebreaks — is settled between two linear scans, and the fare is priced after $O(n)$ work end to end. This is the quiet argument of the chapter at its loudest: the stack’s two verbs, bought for $O(1)$ apiece in lesson 4.1, here assemble into a full notation pipeline that never once needs the array’s shift or the list’s walk — the open end alone carries an entire grammar.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Examination style — the convert-and-evaluate families',
    text: 'Under the CSE Section 4 line — Programming and Data Structures — the expression families are standing, and they come in three shapes. Shape one, the conversion trace: given an infix expression, the siding (operator stack) is asked for after a named token — the exam’s favourite moment is just after a closer, when a held operator has just been popped to the output. Shape two, the evaluation trace: given a postfix train, the plate stack is asked for after each token, and the freshest collapses — 52, then 104 — are the expected working. Shape three, the state question: which form results, or what the output reads at the end — the two fare trains 40 12 + 2 × and 40 12 2 × + are the two answers between which every distractor is built. The habit this lesson drills is the one the chapter has drilled throughout: draw the trace, move by move; the eye that trusts adjacency instead of the stack’s after-state is the exam’s prey.',
  },

  {
    kind: 'para',
    text: 'The expressions seat also closes a set of cousins that chapter 4 has been quietly assembling. The bracket gate of lesson 4.1 — every opener pushed, every closer forced to match the popped opener — is the yard’s closer in miniature: the same push-opener, pop-at-closer discipline, minus the tiers. The call stack — the guard’s clipboard, each boarding check pushed and popped in reverse order on the return leg — is the recursion that the prefix form invites and chapter 5 will formalise. The siding reversal — four coaches pushed M1 M2 M3 M4 and popped M4 M3 M2 M1, eight moves — is the LIFO law in its barest form, the law that both this lesson’s stacks have now put on wages. And the language libraries that the C and Java books catalog ship a stack near the front of every collection hierarchy for exactly this reason: expression work is the oldest wage the stack earns.',
  },

  {
    kind: 'para',
    text: 'The deepest cousin is still ahead, and it deserves naming forward. Return to the recursive definition the lesson opened with: an expression is an operand, or an operator applied to two expressions. Draw that definition — every operator a fork, every operand a leaf — and the 104 fare becomes a small tree: $+$ over 40 and 12, $\\times$ over that fork and the 2. Walk the tree with the operator between its branches and you write infix; with the operator after both branches, postfix; before both branches, prefix. Chapter 5 will give these three walks their formal names — the in-order, post-order and pre-order traversals — and will find the same census waiting there: one walk, each node touched once. The traversal census is this lesson’s close cousin, and the expression tree is the door: what this chapter converted with a stack, the next chapter will simply see as a shape.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep to chapter 5',
    text: 'This is the last content lesson of the unit, and it ends one step from a bigger structure. The three notations of this lesson are the three traversals of one expression tree; the shunting yard is a stack walking that tree’s infix shadow; the evaluation is a stack walking its postfix shadow. Chapter 5 builds the tree itself — the hierarchy the valley’s station map has hinted at all along — and its traversal census will price the walks this chapter has already run. The reader who can trace the siding and the plate stack has, without noticing, learned to trace a tree.',
  },

  {
    kind: 'para',
    text: 'So the unit closes. Three stations, three named edges: lesson 4.1 gave the stack — the plate dispenser, the LIFO discipline, one open end at $O(1)$; lesson 4.2 gave the queue family — the ring, the deque and the waitlist, the discipline of two ends; this lesson gave the stack at work — the fare expressions converted and evaluated in one pass each, the precedence of a table turned into the order of a train. The next lesson is the unit review, which re-runs every witness on one plate: the plate walk and the ring wrap, the overflow and underflow refusals, the fares 104 and 64, and the traces this lesson has pinned. Beyond the review waits chapter 5 and the trees — the structure that both stacks of this chapter have been walking all along without saying so.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fare desk feeds ( 40 + 12 ) × 2 through the shunting yard. What leaves the yard, and what does the siding hold at the moment the closer ) arrives?',
        options: [
          'The output is 40 12 + 2 × — at the closer the siding holds ( +, and the closer pops the + to the output before discarding the opener',
          'The output is 40 12 2 × + — the yard re-orders by tier alone, so the high-tier × always departs first, parentheses or not',
          'The output is × + 40 12 2 — the yard emits each operator before the operands it will claim, the recursive form',
          'The output is 40 12 + 2 × — but the siding held ( + × when the closer arrived, and the closer pops both operators together',
          'The output is 40 + 12 2 × — the closer appends the + to the output between its own operands, where infix would keep it',
        ],
        answer: 0,
        explain:
          'The trace is pinned move by move: the opener is pushed, the 40 leaves, the $+$ parks over the opener, the 12 leaves, and at the closer the siding reads $(~+$ — the closer pops the $+$ to the output and discards the opener; the $\\times$ then parks on the empty siding and rides to the end at the flush, so the departing train is $40~12~+~2~\\times$. Option 1 quotes the no-parentheses fare’s output — in $40 + 12 \\times 2$ there is no closer at all, and the $+$ waits behind the $\\times$ to the very flush; the closer’s early pop is precisely what the parentheses buy. Option 2 quotes the prefix form — the yard emits an operator only after the operands it claims have already left, never before; the operator-first form is a different walk altogether. Option 3 has the right output but the wrong siding: the token order is $(~40~+~12~)~\\times~2$, so at the closer the $\\times$ has not even arrived — the siding holds only the $(~+$ pair. Option 4 leaves the $+$ where infix keeps it — the whole point of the yard is that waiting is done on the siding and departure is done in order, so an operator never re-enters the middle of the output.',
      },
      {
        q: 'The machine runs 40 12 2 × + on the operand stack. Which trace is the honest one?',
        options: [
          'Push 40, push 12, push 2; the leftmost operator + fires first, popping 12 and 40 and pushing 52; then × pops 2 and 52 and pushes 104 — the fare 104',
          'Read right to left: the + is met first, on an empty stack, and its pops hit the spring base — the 4.1 underflow refusal; the fare never lands',
          'Push 40, push 12, push 2; the × pops 2 (right) and 12 (left) and pushes 24; the + pops 24 (right) and 40 (left) and pushes 64 — the fare 64',
          'The machine cannot know the × binds first — postfix carries no parentheses, so the desk must supply them or the walk refuses the fare',
          'Push 40, push 12, push 2; the × pops 2 and 12 and pushes 24; the + then re-pops 40 and 12, still standing from the start, and pushes 52 — the fare 52',
        ],
        answer: 2,
        explain:
          'Postfix is scanned left to right, and an operator fires the moment it is read: the $\\times$ is read before the $+$ in this train, so it fires first, popping its two freshest plates — 2 and 12 — and pushing $12 \\times 2 = 24$; the $+$ then pops 24 and 40 and pushes $40 + 24 = 64$. Option 0 is the infix reflex — evaluating operators in their left-to-right written order — but the $+$ is written after the $\\times$ here, and that trace lands 104, the other fare’s value on the wrong train. Option 1 names the right refusal for the wrong form: the right-to-left scan belongs to prefix, and run on a postfix train backwards it meets the $+$ first on an empty stack — the underflow the 4.1 dispenser refuses, which is why direction is part of the form. Option 3 denies the form’s whole sale — the pairing is already in the order, which is exactly why postfix needs no parentheses; refusing would be the infix machine’s predicament, not the postfix machine’s. Option 4 double-spends plates: the 12 was consumed by the $\\times$’s pop — popped plates leave the stack — so at the $+$ the siding holds 40 and 24, not 40 and 12, and the honest close is $40 + 24 = 64$.',
      },
      {
        q: 'The desk prices 40 + 12 × 2 — no parentheses. What does the expression mean, and what were the parentheses doing in the sibling fare (40 + 12) × 2?',
        options: [
          'It means (40 + 12) × 2 = 104 — the leftmost pair binds first, and the parentheses merely confirmed what left-to-right reading already does',
          'It means 104 as well — the same three numbers must price the same journey; the parentheses were a style choice on the board',
          'It means 40 + (12 × 2) = 64 because the × is the rightmost operator — whichever operator sits furthest right claims its pair first',
          'It means 64, and the parentheses in the sibling fare were decoration — the tier table gives the same pairing either way',
          'It means 40 + (12 × 2) = 64 — the × claims the 12 first because its tier is higher; the parentheses in the sibling fare were a precedence override, and the override is priced: 104 against 64',
        ],
        answer: 4,
        explain:
          'The tier table is decisive: $\\times$ is the high tier and $+$ the low, so $12 \\times 2 = 24$ pairs first and $40 + 24 = 64$; the parentheses in $(40 + 12) \\times 2$ were an override raising the $+$ above the $\\times$ for one pairing, worth exactly $104 - 64 = 40$ at this desk. Option 0 invokes a left-to-right law that does not exist across tiers — the tiebreak only applies within one tier, and precedence outranks position between tiers, which is why $40 - 12 + 2$ pairs left but $40 + 12 \\times 2$ does not. Option 1 denies the board’s own arithmetic: the same three numbers price two different pairings, 104 and 64 — the gap is the lesson’s opening witness, not a bookkeeping error. Option 2 lands the right value by the wrong law — position is irrelevant: written $12 \\times 2 + 40$, the $\\times$ still binds first, because the tier, not the seat, decides. Option 3 is self-defeating — if the tier table paired both writings the same way, the parentheses would have nothing to override and both fares would read 64; the 104 on the board proves the override worked.',
      },
      {
        q: 'During the evaluation of 40 12 + 2 ×, how deep does the operand stack get, and when?',
        options: [
          'Three plates — all three numbers are pushed before any operator fires, the same shape as the sibling train',
          'One plate — the stack only ever holds the running result, each operator consuming both plates the moment it arrives',
          'Two plates — reached once, when 40 and 12 stand together; after the + collapses them to 52 the stack never holds two again',
          'Five plates — the stack mirrors the token stream, one plate per token scanned, operators included',
          'Two plates — reached twice: 40 under 12 before the + collapses them into 52, then 52 under 2 before the × collapses them into 104',
        ],
        answer: 4,
        explain:
          'The trace prices the ceiling exactly: push 40, push 12 — depth 2 — the $+$ collapses them into one plate, 52; push 2 — depth 2 again — the $\\times$ collapses into 104. The ceiling is two plates, touched at two distinct moments, because an operator must find both its plates already standing when it arrives. Option 0 describes the sibling train $40~12~2~\\times~+$, where all three operands genuinely wait before the $\\times$ fires — in this train the $+$ fires after only two pushes. Option 1 denies the holding: between an operator’s arrival and its left operand’s use, the pending value must sit somewhere, and that somewhere is the plate under the top — depth 2 is structural, not incidental. Option 2 has the census half right and forgets the second visit: after the collapse to 52, the 52 waits on the stack while the 2 is pushed on top of it. Option 3 confuses the stack with the stream — five tokens are read one at a time, and operators are verbs, not plates; they take no berth at all.',
      },
      {
        q: 'The single-scan census: why is postfix evaluation one pass, O(n), with no token re-read?',
        options: [
          'Because push and pop are O(1) — the top index moves one step per operation, so even a method that re-read tokens would stay fast',
          'Because the pairing is pre-computed into the token order — each of the five tokens is touched exactly once, an operand one push, an operator two pops and one push; the stack holds the pending work so the scan never looks back',
          'Because the fare is short — with only three numbers and two operators any method is effectively instant; the census holds only for desk-sized expressions',
          'Because the evaluation scans right to left, halving the work — the direction alone removes half the tokens from every pass',
          'Because the shunting yard already paid the full cost — once the conversion is done, the evaluation itself is free: O(1) for any train',
        ],
        answer: 1,
        explain:
          'The order-first form is the whole trick: an operator always arrives immediately after the two values it claims, so the machine needs no look-ahead to find a pair and no re-scan to match a parenthesis — infix’s two expensive questions are both already answered, and the stack remembers the pending left values between answers. So the five tokens cost five touches — three operand pushes, and two operators at two pops and one push each — one pass, $O(n)$. Option 0 states a true half: the $O(1)$ verbs make each move cheap, but cheap moves do not make a census — a method that re-read its tokens would take many cheap steps per token, and the pass count is precisely what the census measures. Option 2 misreads a general law as a small-number accident — the single scan holds for a train of any length, a hundred tokens or a million; the fare is only the illustration. Option 3 invents a direction the walk never uses — postfix reads left to right, and the right-to-left discipline belongs to the prefix form. Option 4 double-counts nothing into free: the yard is itself one $O(n)$ pass and the evaluation another — each walk is cheap because each is single-scan, not because either is free.',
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
            q: 'Walk (40 + 12) × 2 through the shunting yard: name the siding and the output after every move, and write the machine form that leaves the yard.',
            solution: [
              'Take the token stream left to right: $(~40~+~12~)~\\times~2$ — seven tokens: the opener, three operands, two operators and a closer, in that arrival order.',
              'So, the opener is pushed — a wall holding the yard open — and the 40, an operand, never waits: siding $(~$, output 40.',
              'Now, the $+$ arrives with only the opener beneath it, and an opener never pops for a tier question, so it parks; the 12 leaves straight away: siding $(~+$, output 40 12.',
              'Check the closer: the $)$ pops the held $+$ to the output and discards the opener — siding empty, output 40 12 +, the override’s work done.',
              'Now the tail: the $\\times$ parks on the empty siding, the 2 leaves — output 40 12 + 2 — and the end-flush pops the $\\times$ to the end of the train.',
              'Hence the departing form is $40~12~+~2~\\times$ — the $+$ held open for three moves, the $\\times$ riding to the very end.',
            ],
            answer: 'The siding and output after each move: ( /(, 40 /((, + /(( +, 12 /( +, ) /empty — 40 12 +, × /×, 2 /× — 40 12 + 2, end /empty — 40 12 + 2 ×.',
            figures: [
              {
                caption:
                  'The shunting trace for this solution: the siding and the departing output after each of the eight moves — the opener amber, the held + released by the closer at move five, the × flushed last.',
                svg: ds43ShuntingTraceSvg(),
              },
            ],
          },
          {
            q: 'Run the machine form 40 12 + 2 × on the operand stack: name every push and every pop, and land the fare.',
            solution: [
              'Take the departing train left to right: $40~12~+~2~\\times$ — three operands and two operators, five tokens, no parentheses anywhere.',
              'So, the 40 is pushed; the 12 is pushed — two plates standing, 40 below, 12 on top.',
              'Now, the $+$ fires: it pops 12 (the first pop, the right operand) and 40 (the second, the left) and pushes $40 + 12 = 52$ — one plate stands.',
              'Check the $\\times$: the 2 is pushed — 52 below, 2 on top — and the $\\times$ pops 2 (right) and 52 (left), pushing $52 \\times 2 = 104$.',
              'Hence the walk ends with exactly one plate standing: 104 — the fare the desk’s parentheses priced, landed without a table or a mark.',
            ],
            answer: 'push 40; push 12; + pops 12 and 40, pushes 52; push 2; × pops 2 and 52, pushes 104 — the fare 104.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Convert 40 + 12 × 2 at the yard and evaluate the result: show why the × leaves the siding before the +, and land the fare.',
            solution: [
              'Take the stream: $40 + 12 \\times 2$ — no parentheses this time, so the tier table alone decides every pairing.',
              'So, the 40 leaves, the $+$ parks on the empty siding, and the 12 leaves: siding $+$, output 40 12 — identical so far to its sibling’s walk.',
              'Now, the $\\times$ arrives, and the tier check has real work: the siding’s top is the $+$, the LOW tier, and the rule clears only waiting operators of greater-or-equal tier — so nothing is evicted and the $\\times$ parks above: siding $+~\\times$, output 40 12 2 once the 2 leaves.',
              'Check the end-flush: the siding pops top first, $\\times$ before $+$, so the departing train is $40~12~2~\\times~+$ — not the sibling’s $40~12~+~2~\\times$; the bind order left with the tokens.',
              'Now evaluate: push 40, push 12, push 2 — three plates, the deepest moment; the $\\times$ pops 2 (right) and 12 (left) and pushes $12 \\times 2 = 24$; the $+$ pops 24 (right) and 40 (left) and pushes $40 + 24 = 64$.',
              'Hence the fare is 64 — the $\\times$ bound first because the yard had already moved it first: the precedence baked into the order, and priced 40 below the sibling fare.',
            ],
            answer: '40 + 12 × 2 → 40 12 2 × +; the × pops 2 and 12 and pushes 24, the + pops 24 and 40 and pushes 64 — the fare 64.',
            figures: [
              {
                caption:
                  'The second fare’s plate walk for this solution: 40 12 2 × + drawn step by step — three plates waiting at the deepest moment, the × collapse to 24, the + collapse to the fare 64.',
                svg: ds43SecondFareSvg(),
              },
            ],
          },
          {
            q: 'A fresh fare at the same desk: (24 + 18) × 3. Convert it at the yard, write the machine form, and evaluate it to the fare.',
            solution: [
              'Take the fresh stream: $(~24~+~18~)~\\times~3$ — the same shape as the 104 walk, three new numbers riding the same discipline.',
              'So, the opener is pushed, the 24 leaves, the $+$ parks over the opener, and the 18 leaves: siding $(~+$, output 24 18.',
              'Now, the closer pops the held $+$ to the output and discards the opener — output 24 18 + — and the $\\times$ parks on the empty siding while the 3 leaves: output 24 18 + 3, siding $\\times$.',
              'Check the end-flush: the $\\times$ pops to the end of the train — the machine form is $24~18~+~3~\\times$, the 104 walk’s shape with new numbers.',
              'Now evaluate: push 24, push 18; the $+$ pops 18 and 24 and pushes $24 + 18 = 42$; push 3; the $\\times$ pops 3 and 42 and pushes $42 \\times 3 = 126$.',
              'Hence the fare is 126 — the fresh numbers landed by the very same moves, the discipline unchanged by the cargo.',
            ],
            answer: '(24 + 18) × 3 → 24 18 + 3 ×; the + collapse 42, the × collapse 126 — the fare 126.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The prefix form × + 40 12 2: read it right to left on the operand stack and land the fare; then say what the walk shares with the postfix evaluation and what it mirrors.',
            solution: [
              'Take the prefix train right to left: $2, 12, 40, +, \\times$ — the operands arrive before their operators, the exact mirror of the postfix reading.',
              'So, push 2, push 12, push 40 — three plates standing, the same deepest moment the sibling postfix fare shows.',
              'Now, the $+$ fires: the first pop is now the LEFT operand — 40 — and the second is the right, 12, and it pushes $40 + 12 = 52$.',
              'Check the $\\times$: it pops 52 (left) and 2 (right) and pushes $52 \\times 2 = 104$ — the fare the postfix form also lands.',
              'Hence $\\times~+~40~12~2 \\rightarrow 104$: the same fare and the same plate census, with the pop roles mirrored — prefix reads right to left because its operators ride before their operands, where postfix reads left to right because its operators ride after.',
            ],
            answer: '× + 40 12 2, read right to left: push 2, 12, 40; the + pops 40 and 12, pushes 52; the × pops 52 and 2, pushes 104 — the same fare as the postfix walk, mirrored.',
          },
          {
            q: 'The desk must size the dispenser before the day’s walks: for the two machine forms 40 12 + 2 × and 40 12 2 × +, census the tokens, the stack moves and the deepest reach of the stack, and say which walk needs the wider dispenser.',
            solution: [
              'Take the token census first: both trains carry five tokens — three operands and two operators — so both walks are single scans, each token touched once, $O(n)$ apiece.',
              'So, the move census is shared too: five pushes apiece (the three operands 40, 12 and 2, plus the two results) and four pops apiece (two operators × two pops) — nine stack moves each, every one $O(1)$.',
              'Now, the depth census for $40~12~+~2~\\times$: the stack peaks at two plates — 40 under 12 before the $+$, then 52 under 2 before the $\\times$.',
              'Check the sibling $40~12~2~\\times~+$: all three operands wait before the $\\times$ fires, so the stack peaks at three plates — the walk’s deepest moment.',
              'Hence the sibling needs the wider dispenser — three plates against two — while the moves stay nine apiece: dropping the parentheses changed nothing in the move census and paid one plate of depth, the honest price of the order-first form.',
            ],
            answer: 'Both walks: 5 tokens, 9 stack moves, one pass each; the depth peaks at 2 plates for 40 12 + 2 × and 3 plates for 40 12 2 × + — the parenthesis-free train needs the wider dispenser.',
          },
        ],
      },
    ],
  },
]
