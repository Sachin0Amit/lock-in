import type { Block } from '../../../src/data/library/types'

function db15EngineMapSolSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, anchor: string, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const head = (x: number, y: number, w: number, fill: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="24" rx="8" fill="${fill}"/><rect x="${x}" y="${y + 12}" width="${w}" height="12" fill="${fill}"/>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, mk: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1.5" marker-end="url(#${mk})"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 920 570" role="img" aria-label="The engine map: users and applications feed the query processor, whose DML compiler, query optimizer and query interpreter pass work to the storage manager, whose file manager, buffer manager, authorization and integrity manager and DDL interpreter own the disk storage of data files, the data dictionary and the indices; DDL statements take a side door into the storage manager, and the transaction manager, holding concurrency control, recovery and the deadlock echo, watches the whole walk.">`
  )
  g.push(
    `<defs><marker id="db15amA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15amB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs>`
  )
  g.push(mid(460, 30, 14, '#1e293b', 700, 'The engine map — three components over one disk'))
  g.push(card(130, 46, 660, 54, '#94a3b8', 1))
  g.push(mid(460, 68, 13, '#1e293b', 700, 'users and applications'))
  g.push(mid(460, 88, 12, '#64748b', 400, 'application programs · query tools · administration tools'))
  g.push(arrow(400, 100, 400, 132, '#334155', 'db15amA'))
  g.push(side(412, 120, 'start', 12, '#64748b', 'queries and DML statements'))
  g.push(
    `<path d="M 132 100 L 132 256 L 148 288" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15amB)"/>`
  )
  g.push(side(126, 200, 'end', 12, '#64748b', 'DDL statements'))
  g.push(card(150, 140, 470, 96, '#2563eb', 1.5))
  g.push(head(150, 140, 470, '#2563eb'))
  g.push(mid(385, 157, 13, '#ffffff', 700, 'query processor — 3 sub-components'))
  g.push(cell(168, 178, 128, 30))
  g.push(mid(232, 197, 12, '#334155', 400, 'DML compiler'))
  g.push(arrow(298, 193, 312, 193, '#d97706', 'db15amB'))
  g.push(cell(318, 178, 142, 30))
  g.push(mid(389, 197, 12, '#334155', 400, 'query optimizer'))
  g.push(arrow(460, 193, 474, 193, '#d97706', 'db15amB'))
  g.push(cell(482, 178, 128, 30))
  g.push(mid(546, 197, 12, '#334155', 400, 'query interpreter'))
  g.push(mid(385, 226, 12, '#64748b', 400, 'one statement in — the lowest-cost plan out'))
  g.push(card(150, 292, 470, 150, '#2563eb', 1.5))
  g.push(head(150, 292, 470, '#2563eb'))
  g.push(mid(385, 309, 13, '#ffffff', 700, 'storage manager — 4 sub-components'))
  g.push(cell(166, 322, 216, 36))
  g.push(mid(274, 344, 12, '#334155', 400, 'file manager'))
  g.push(cell(392, 322, 216, 36))
  g.push(mid(500, 344, 12, '#334155', 400, 'buffer manager'))
  g.push(cell(166, 364, 216, 44))
  g.push(mid(274, 383, 12, '#334155', 400, 'authorization and'))
  g.push(mid(274, 400, 12, '#334155', 400, 'integrity manager'))
  g.push(cell(392, 364, 216, 44))
  g.push(mid(500, 390, 12, '#334155', 400, 'DDL interpreter'))
  g.push(mid(385, 430, 12, '#64748b', 400, 'the interface between the disk’s raw data and every caller'))
  g.push(card(660, 140, 180, 250, '#059669', 1.5))
  g.push(head(660, 140, 180, '#059669'))
  g.push(mid(750, 157, 12, '#ffffff', 700, 'transaction manager'))
  g.push(cell(676, 176, 148, 30))
  g.push(mid(750, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(676, 214, 148, 30))
  g.push(mid(750, 233, 12, '#334155', 400, 'recovery'))
  g.push(cell(676, 252, 148, 30))
  g.push(mid(750, 271, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(750, 312, 12, '#64748b', 400, 'watches the whole walk'))
  g.push(mid(750, 330, 12, '#64748b', 400, 'from compile to disk'))
  g.push(
    `<line x1="660" y1="170" x2="620" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="170" r="3" fill="#d97706"/><circle cx="620" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<line x1="660" y1="350" x2="620" y2="350" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="350" r="3" fill="#d97706"/><circle cx="620" cy="350" r="3" fill="#d97706"/>`
  )
  g.push(card(150, 470, 690, 64, '#94a3b8', 1))
  g.push(mid(495, 496, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(495, 518, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(arrow(300, 442, 300, 462, '#334155', 'db15amA'))
  g.push(side(312, 458, 'start', 12, '#64748b', 'low-level file commands'))
  g.push(arrow(560, 466, 560, 444, '#334155', 'db15amA'))
  g.push(side(572, 458, 'start', 12, '#64748b', 'data pages'))
  g.push('</svg>')
  return g.join('')
}

function db15ArchitectureSolSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 940 540" role="img" aria-label="The architecture census in three columns: centralized, where one server machine holds the whole engine and users reach it directly; client and server two tiers, where the application lives at the client and calls the database server through query-language statements; and client and server three tiers, where a front-end browser with no direct database calls talks to an application server holding the business logic, which talks to the database system at the back end.">`
  )
  g.push(
    `<defs><marker id="db15bmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs>`
  )
  g.push(mid(470, 28, 14, '#1e293b', 700, 'The architecture census — centralized · two-tier · three-tier'))
  g.push(`<rect x="24" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(168, 65, 13, '#ffffff', 700, 'centralized'))
  g.push(`<rect x="326" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(470, 65, 13, '#ffffff', 700, 'client/server — two tiers'))
  g.push(`<rect x="628" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(772, 65, 13, '#ffffff', 700, 'client/server — three tiers'))
  g.push(card(68, 92, 200, 50, '#94a3b8', 1))
  g.push(mid(168, 114, 13, '#334155', 700, 'users of every kind'))
  g.push(mid(168, 134, 12, '#64748b', 400, 'terminals in one room'))
  g.push(`<line x1="168" y1="142" x2="168" y2="184" stroke="#334155" stroke-width="1.5" marker-end="url(#db15bmA)"/>`)
  g.push(card(68, 190, 200, 130, '#2563eb', 1.5))
  g.push(mid(168, 214, 13, '#334155', 700, 'one server machine'))
  g.push(mid(168, 236, 12, '#64748b', 400, 'the whole engine lives here'))
  g.push(mid(168, 254, 12, '#64748b', 400, 'query processor +'))
  g.push(mid(168, 272, 12, '#64748b', 400, 'storage manager +'))
  g.push(mid(168, 290, 12, '#64748b', 400, 'transaction manager'))
  g.push(mid(168, 348, 12, '#64748b', 400, 'parallel CPUs on one box'))
  g.push(mid(168, 366, 12, '#64748b', 400, 'keep this same census'))
  g.push(mid(168, 384, 12, '#64748b', 400, 'shared memory, one room'))
  g.push(card(350, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(470, 114, 13, '#334155', 700, 'client machine'))
  g.push(mid(470, 136, 12, '#64748b', 400, 'the application lives here'))
  g.push(`<line x1="470" y1="148" x2="470" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(482, 176, 12, '#64748b', 'network'))
  g.push(card(350, 200, 240, 56, '#2563eb', 1.5))
  g.push(mid(470, 222, 13, '#334155', 700, 'database server'))
  g.push(mid(470, 244, 12, '#64748b', 400, 'the engine, called with queries'))
  g.push(mid(470, 292, 12, '#64748b', 400, 'the client holds the app'))
  g.push(mid(470, 310, 12, '#64748b', 400, 'and the business logic,'))
  g.push(mid(470, 328, 12, '#64748b', 400, 'calling the server through'))
  g.push(mid(470, 346, 12, '#64748b', 400, 'query-language statements'))
  g.push(card(652, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(772, 114, 13, '#334155', 700, 'the client: a front end'))
  g.push(mid(772, 136, 12, '#64748b', 400, 'no direct database calls'))
  g.push(`<line x1="772" y1="148" x2="772" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 176, 12, '#64748b', 'network'))
  g.push(card(652, 200, 240, 56, '#059669', 1.5))
  g.push(mid(772, 222, 13, '#334155', 700, 'application server'))
  g.push(mid(772, 244, 12, '#64748b', 400, 'the business logic lives here'))
  g.push(`<line x1="772" y1="256" x2="772" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 282, 12, '#64748b', 'network'))
  g.push(card(652, 304, 240, 56, '#2563eb', 1.5))
  g.push(mid(772, 326, 13, '#334155', 700, 'database system'))
  g.push(mid(772, 348, 12, '#64748b', 400, 'the engine at the back end'))
  g.push(mid(772, 396, 12, '#64748b', 400, 'browsers and mobile apps'))
  g.push(mid(772, 414, 12, '#64748b', 400, 'at the front; better security'))
  g.push(mid(772, 432, 12, '#64748b', 400, 'and better performance'))
  g.push(card(120, 464, 700, 48, '#94a3b8', 1))
  g.push(mid(470, 486, 12, '#334155', 400, 'whichever tier count a deployment chooses,'))
  g.push(mid(470, 504, 12, '#334155', 400, 'the census inside the engine stays the same 3 components'))
  g.push('</svg>')
  return g.join('')
}

function db15QueryPathSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 820 730" role="img" aria-label="The query path: a declarative query arrives, the DML compiler builds an evaluation plan, the query optimizer picks the cheapest of the alternative plans, the query interpreter executes it, the storage manager checks authorization and integrity, the buffer manager serves a page from memory or the file manager reads it from disk, and the answer returns to the caller as a table; the transaction manager wraps the whole walk, and DDL statements take a side door to the DDL interpreter.">`
  )
  g.push(
    `<defs><marker id="db15cqD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15cqA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker><marker id="db15cqV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker></defs>`
  )
  g.push(mid(410, 26, 14, '#1e293b', 700, 'The query path — one statement’s walk through the engine'))
  g.push(card(90, 46, 440, 60, '#94a3b8', 1))
  g.push(mid(310, 68, 13, '#334155', 700, 'a declarative query arrives — what, not how'))
  g.push(mid(310, 92, 12, '#64748b', 400, 'select name from instructor;'))
  g.push(`<line x1="310" y1="106" x2="310" y2="134" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 140, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 160, 13, '#2563eb', 700, 'the DML compiler'))
  g.push(mid(310, 178, 12, '#334155', 400, 'builds an evaluation plan of low-level steps'))
  g.push(`<line x1="310" y1="190" x2="310" y2="216" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 220, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 240, 13, '#2563eb', 700, 'the query optimizer'))
  g.push(mid(310, 258, 12, '#334155', 400, 'same answer, many plans — it picks the cheapest'))
  g.push(`<line x1="310" y1="270" x2="310" y2="296" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 300, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 320, 13, '#2563eb', 700, 'the query interpreter'))
  g.push(mid(310, 338, 12, '#334155', 400, 'runs the chosen plan, step by step'))
  g.push(`<line x1="310" y1="350" x2="310" y2="376" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 380, 440, 64, '#059669', 1.5))
  g.push(mid(310, 402, 13, '#059669', 700, 'into the storage manager'))
  g.push(mid(310, 421, 12, '#334155', 400, 'the authorization and integrity manager checks access'))
  g.push(mid(310, 439, 12, '#334155', 400, 'the DDL interpreter files definitions in the dictionary'))
  g.push(`<line x1="310" y1="444" x2="310" y2="474" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 480, 440, 64, '#059669', 1.5))
  g.push(mid(310, 502, 13, '#059669', 700, 'the buffer manager'))
  g.push(mid(310, 521, 12, '#334155', 400, 'a page already in memory is a hit — served at once'))
  g.push(mid(310, 539, 12, '#334155', 400, 'a miss: the file manager reads it from the disk'))
  g.push(`<line x1="310" y1="544" x2="310" y2="574" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 580, 440, 54, '#94a3b8', 1))
  g.push(mid(310, 602, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(310, 622, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(card(600, 140, 180, 300, '#059669', 1.5))
  g.push(`<rect x="600" y="140" width="180" height="24" rx="8" fill="#059669"/>`)
  g.push(`<rect x="600" y="152" width="180" height="12" fill="#059669"/>`)
  g.push(mid(690, 157, 12, '#ffffff', 700, 'the transaction manager'))
  g.push(cell(614, 176, 152, 30))
  g.push(mid(690, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(614, 220, 152, 30))
  g.push(mid(690, 239, 12, '#334155', 400, 'recovery'))
  g.push(cell(614, 264, 152, 30))
  g.push(mid(690, 283, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(690, 322, 12, '#64748b', 400, 'wraps the whole walk:'))
  g.push(mid(690, 340, 12, '#64748b', 400, 'all-or-none steps,'))
  g.push(mid(690, 358, 12, '#64748b', 400, 'state restored after a'))
  g.push(mid(690, 376, 12, '#64748b', 400, 'crash — no lost updates'))
  g.push(
    `<line x1="600" y1="170" x2="540" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqA)"/><circle cx="600" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<path d="M 690 440 L 690 505 L 540 505" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqA)"/><circle cx="690" cy="440" r="3" fill="#d97706"/>`
  )
  g.push(
    `<path d="M 90 78 L 46 78 L 46 402 L 84 402" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqV)"/>`
  )
  g.push(
    `<path d="M 90 607 L 20 607 L 20 76 L 84 76" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#db15cqA)"/>`
  )
  g.push(`<line x1="90" y1="664" x2="130" y2="664" stroke="#d97706" stroke-width="1.5"/>`)
  g.push(side(142, 668, 12, '#334155', 'the answer returns to the caller as a table of names'))
  g.push(`<line x1="90" y1="688" x2="130" y2="688" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(142, 692, 12, '#334155', 'DDL statements take the side door — the DDL interpreter files them'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15c: Block[] = [
  {
    kind: 'heading',
    text: 'The History Echo, and the Road Map in Disguise',
  },
  {
    kind: 'para',
    text: 'The engine census did not arrive fully assembled; it accreted, and the accretion order explains the parts. In the 1950s and early 1960s, data lived on magnetic tapes: processing was sequential — a payroll run read a master tape alongside a deck of raise cards in the same sorted order, and wrote a new master tape — and that era’s deepest lesson was that the medium dictates the method. The late 1960s and early 1970s brought hard disks into widespread use, and direct access changed everything: any location on the disk could be reached without walking to it, so data escaped the sequential treadmill. With the disk came the first data models built to exploit it — the network and hierarchical families of Lesson 1.2’s census — which stored lists and trees on disk and let programmers construct and manipulate those structures themselves, coding procedurally and carrying efficiency in their own heads.',
  },
  {
    kind: 'para',
    text: 'Then came the turn. A landmark 1970 paper by Edgar Codd defined the relational model and nonprocedural ways of querying it — declare what you want, not how to walk to it — and its simplicity, together with the possibility of hiding implementation details completely from the programmer, was enticing indeed. It was also, at first, dismissed: relational systems were perceived as too slow beside the established network and hierarchical engines, whose programmers still hand-planned every navigation. What changed the verdict was engine work. Projects such as System R at IBM Research and Ingres at Berkeley built the techniques — compilation, optimization, efficient execution — that let a declarative statement run as fast as a hand-navigated one, and the first commercial relational products followed. By the early 1980s relational databases were competitive even on performance, and from there the model went on to reign; Codd’s contribution was later recognized with computing’s highest honour, the Turing Award.',
  },
  {
    kind: 'para',
    text: 'Read that history through this lesson’s census and it stops being trivia. The relational model’s whole wager was the declarative bargain, and the declarative bargain is unaffordable without an engine that owns the planning: the DML compiler to translate, the query optimizer to choose among alternative plans, the query interpreter to execute. The ancestors lost ground not because their structures were bad but because they pushed the planning duty onto every programmer — the network and hierarchical programmer navigated, while the relational user simply asked. The optimizer is not an accessory of the relational model; it is the organ that made the model viable. That is why the census, and not the syntax, is the real history of the field.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: '1970 — the paper that turned a census into a machine',
    text: 'Codd’s paper defined the relational model together with nonprocedural querying, and the two halves had to arrive together: a nonprocedural language with no engine to plan for it would have stayed a toy. The performance doubts of the following decade were doubts about the engine, not about the model — and System R and Ingres answered them by building the query processor’s census, at which point the relational model’s ergonomics won the market. When you meet the optimizer in this book’s later chapters, meet it as the organ that paid for Codd’s wager.',
  },
  {
    kind: 'para',
    text: 'The newest echo runs the argument in reverse. Through the 2000s the data grew stranger — posts, connections, documents, streams — and the web’s scale demanded clusters of machines. A generation of so-called NoSQL systems chose lightweight data management, named originally for their lack of the query language SQL, a name later read as not only SQL. Two freedoms were bought by trading against the census. Against the query processor they traded declarative querying: programmers gained flexibility in data shape and paid for it by writing their own access logic again. Against the transaction manager they traded strict consistency, adopting eventual consistency — distributed copies of data may be inconsistent for a while, so long as they converge in the absence of further updates. By the 2010s the bill came due, and those systems began adding back stricter consistency and higher-level querying, walking home toward the census they had left. The moral is the census’s own: you can trade a component away, but you cannot trade its duty away — you can only choose who pays it.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The 1950s and early 1960s — magnetic tapes: sequential processing; the medium dictates the method.',
      'The late 1960s and 1970s — hard disks bring direct access; the network and hierarchical ancestors let programmers navigate lists and trees themselves.',
      '1970 — Codd’s relational paper defines the model and nonprocedural querying, which must now wait for an engine that can plan.',
      'The early 1980s — System R and Ingres make the relational engine fast, and the model goes on to reign.',
      'The 2000s and 2010s — the web’s 24 × 7 scale; NoSQL trades against the census, then trades much of it back.',
    ],
  },
  {
    kind: 'para',
    text: 'So the census is the book’s table of contents in disguise. The chapters ahead of this one take the components one by one: SQL, the query processor’s incoming voice, is chapter 3’s subject, and chapters 5 through 9 of this book own the engine’s components in turn. When a chapter opens, ask which census line it serves — the question turns a table of contents into a single picture you already hold, and it keeps this book from reading as a sequence of topics rather than as one machine examined part by part. That is the practical gift of the lesson: from here on, no chapter introduces a subsystem; each deepens a subsystem you have already placed on the map.',
  },
  {
    kind: 'para',
    text: 'One last lens before the exercises. The GATE CSE Section 9 ledger names — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — is this chapter’s syllabus in miniature, and this lesson serves the last two names directly while previewing the third. The component-to-function match reappears in every format this book trains you for: as a one-mark question it asks for a name against a duty; as a two-mark question it asks for a sub-census count; as an aptitude answer it asks which component a failure story implicates. You now hold all three answers for every line of the census — and the quiz and exercises below exist to make you prove it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'atomicity',
        def: 'the all-or-none requirement: a transaction happens in its entirety or leaves no trace — the recovery manager’s duty when the unit fails.',
      },
      {
        term: 'consistency',
        def: 'the requirement that a transaction carry a consistent database state into a consistent one; constraints declared once in the dictionary are the engine’s share of that work.',
      },
      {
        term: 'durability',
        def: 'the requirement that a committed transaction’s effect survive any later failure — the recovery manager’s duty at the other edge of time.',
      },
      {
        term: 'three-tier architecture',
        def: 'the modern arrangement — a front end with no database calls, an application server holding the business logic, and the database system at the back end.',
      },
      {
        term: 'eventual consistency',
        def: 'the NoSQL-era trade: distributed copies of data may disagree for a while, so long as they converge in the absence of further updates.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which component provides the interface between the low-level data stored in the database and the application programs and queries submitted to the system?',
        options: [
          'The query optimizer, because it picks the cheapest evaluation plan before any data is touched.',
          'The buffer manager, because it fetches pages from disk into main memory.',
          'The storage manager, because it stores, retrieves and updates data, translating statements into low-level file-system commands.',
          'The DDL interpreter, because it records schema definitions in the data dictionary.',
          'The transaction manager, because it keeps concurrent executions free of conflict.',
        ],
        answer: 2,
        explain:
          'The definition is the census line itself: the storage manager is the interface between the low-level stored data and every application program and query, and its verbs — store, retrieve, update — come with the duty of translating statements into low-level file-system commands. The optimizer option fails because the optimizer lives inside the query processor and only chooses among plans that already exist; it never touches stored data. The buffer-manager option names a part where the whole is asked for — the buffer manager is one sub-component of the storage manager, the page-moving part. The DDL-interpreter option fails because that sub-component serves definitions only, filing them in the data dictionary; it is not the general interface. The transaction-manager option confuses guarding correctness of executions with owning access to the bytes.',
      },
      {
        q: 'One declarative statement arrives at the engine. Which pairing correctly names the sub-component that first translates it, and the one that then chooses among the alternative plans?',
        options: [
          'The query interpreter translates it, and the DML compiler chooses among the plans.',
          'The DML compiler translates it into an evaluation plan, and the query optimizer chooses the lowest-cost plan.',
          'The buffer manager translates it, and the authorization and integrity manager chooses.',
          'The DDL interpreter translates it, and the file manager chooses.',
          'The recovery manager translates it, and concurrency control chooses.',
        ],
        answer: 1,
        explain:
          'The DML compiler translates DML statements into an evaluation plan of low-level instructions, and because a query usually has many alternative plans that all give the same result, the query optimizer picks the lowest-cost one — the two halves of the query processor’s census. The first option reverses the pair: the query interpreter executes the chosen plan and translates nothing. The third option puts a page-mover in a parser’s job and a guard in a planner’s — the buffer manager moves pages, and the authorization and integrity manager tests constraints and authority. The fourth option confuses the two languages: the DDL interpreter files definitions, and the file manager allocates disk space. The fifth option drags the transaction manager’s sub-census into the query processor’s work — recovery and concurrency control never compile statements.',
      },
      {
        q: 'In our census, how many sub-components does the storage manager own, and which of them tests that integrity constraints are satisfied and that users are authorized to access data?',
        options: [
          '3 sub-components, and the file manager does the testing.',
          '3 sub-components, and the buffer manager does the testing.',
          '4 sub-components, and the DDL interpreter does the testing.',
          '4 sub-components, and the authorization and integrity manager does the testing.',
          '4 sub-components, and the file manager does the testing.',
        ],
        answer: 3,
        explain:
          'Our census seats four sub-components under the storage manager — the file manager, the buffer manager, the authorization and integrity manager, and the DDL interpreter — and the testing duty is in the third name itself: it tests whether integrity constraints are satisfied and checks the authority of users to access data. The options that count 3 confuse the storage census with the query processor’s census of 3, and neither the file manager nor the buffer manager is a tester in any census — one allocates disk space and manages the on-disk structures, the other moves pages into memory. Of the options that count 4, the DDL-interpreter option misfiles the duty, since the interpreter records definitions in the data dictionary, and the file-manager option fails the same way — allocation is not examination.',
      },
      {
        q: 'A transfer debits one record, and the machine crashes before the matching credit lands. Which sub-census owns the repair, and which property names the all-or-none requirement the repair enforces?',
        options: [
          'Concurrency control owns the repair, and the property is isolation.',
          'The deadlock echo owns the repair, and the property is consistency.',
          'The buffer manager owns the repair, and the property is durability.',
          'The query optimizer owns the repair, and the property is consistency.',
          'Recovery owns the repair, and the property is atomicity.',
        ],
        answer: 4,
        explain:
          'A failed unit of work must have no effect on the database state: the recovery manager’s duty is to detect the failure and restore the state that existed before the transaction started, and the all-or-none requirement it enforces is atomicity. The concurrency-control option guards units that overlap in time, not machines that die — no second transaction is involved, so isolation is not the property at stake. The deadlock-echo option concerns two units each waiting on the other — the Operating Systems book’s chapter 4 and 5 ground — and consistency is the requirement that a successful unit carry a consistent state into a consistent one, which is not what failed here. The buffer-manager option caches pages and owns no repair policy. The optimizer option chooses plans and has nothing to unwind.',
      },
      {
        q: 'Students reach a university portal through browsers; the portal’s rules — what a registration may do, and under what conditions — run on a server that alone talks to the database system. Which architecture is this, and where does the business logic live?',
        options: [
          'Three-tier — the business logic lives in the application server.',
          'Two-tier — the business logic lives in the client application.',
          'Three-tier — the business logic lives in the database server.',
          'Centralized — the business logic lives on the one server machine.',
          'Three-tier — the business logic lives in the browser.',
        ],
        answer: 0,
        explain:
          'Browsers are front ends that hold no direct database calls; they communicate with an application server, the business logic — what actions to carry out under what conditions — is embedded in that application server, and the application server alone communicates with the database system: the three-tier census exactly. The two-tier option describes the earlier generation, in which the application resides at the client machine. The database-server option misplaces the logic, since the back end holds the engine and the data rather than the rules. The centralized option collapses the three distinct roles onto one machine serving everyone directly. The browser option contradicts the whole point of the third tier — the front end is deliberately thin, holding no database calls and therefore no logic worth stealing.',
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
            q: 'The duty roster. Five one-line duties are listed below. For each, name the sub-component that owns it in our census: (a) allocating space on disk storage and managing the data structures that represent information stored on disk; (b) fetching data from disk into main memory and deciding what to cache; (c) testing that integrity constraints are satisfied and that users are authorized; (d) recording a create table definition in the data dictionary; (e) choosing the lowest-cost plan among the alternatives for one query.',
            solution: [
              'Take each duty as a phrase and hunt for its verb in the census: the census is a duty list first and a name list second, so the verb is the whole game.',
              'So, duty (a) speaks of allocation on disk and of the structures that live there — that is the file manager’s brief, filed under the storage manager.',
              'Now, duty (b) is all about pages moving between disk and memory and about what stays cached — the buffer manager, the sub-component that lets the database hold data much larger than main memory.',
              'Check duties (c) and (d) against the storage census as well: (c) names the testing of constraints and authority — the authorization and integrity manager; (d) is a definition being filed as metadata — the DDL interpreter, which records DDL statements in the data dictionary.',
              'Hence duty (e) is the odd one out in the best way: choosing the cheapest among many plans that give the same answer is the query optimizer — the only duty of the five that lives outside the storage manager, in the query processor’s pipeline.',
            ],
            answer:
              'file manager · buffer manager · authorization and integrity manager · DDL interpreter · query optimizer',
            figures: [
              {
                caption:
                  'The engine map, re-read as a duty roster: each of the five duties in this exercise is one sub-panel under its owner, and the only duty that leaves the storage side — choosing the cheapest plan — belongs to the query optimizer in the pipeline above.',
                svg: db15EngineMapSolSvg(),
              },
            ],
          },
          {
            q: 'Census arithmetic. Our census counts 3 components: the storage manager owns 4 sub-components, the query processor 3, and the transaction manager 3. How many sub-components does the whole census hold? Then suppose a different census seats the DDL interpreter beside the DML compiler in the query processor instead of in the storage manager — does the total change?',
            solution: [
              'Take the three sub-censuses as separate piles: 4 under storage, 3 under query processing, 3 under transactions.',
              'So, the total is $4 + 3 + 3 = 10$ sub-components distributed across the 3 components.',
              'Now, re-seat the DDL interpreter as the question asks: the storage census drops to 3, and the query-processor census rises to 4.',
              'Check the new total: $3 + 4 + 3 = 10$ — unchanged, because re-seating moves a sub-component; it does not delete one or add one.',
              'Hence the lesson for the exam: the count 10 is stable, but the seating is a census convention. Read the duty before the address, and no seating can fool you.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The walk of one statement. An analyst submits the declarative statement select name from instructor to the engine. Walk it through the census station by station, and explain why the analyst never names a file.',
            solution: [
              'Take the statement as it stands: it is declarative — it says what is wanted, every name in the instructor relation, and not how to get it — so the engine owes it a plan.',
              'So, the DML compiler translates it into an evaluation plan of low-level instructions; the query optimizer then picks the lowest-cost plan among the alternatives that all return the same answer; and the query interpreter executes that plan, step by step.',
              'Now, the interpreter’s steps call into the storage manager: the authorization and integrity manager checks the caller first, then the buffer manager serves the needed pages from memory on a hit, or asks the file manager to read them from the disk on a miss.',
              'Check the whole trip against the figure: statement, then compiler, optimizer, interpreter, then storage manager, buffer or file, then disk storage — and the answer returns to the caller as a table, one column of names.',
              'Hence the analyst never names a file because naming files is the plan’s job, not the caller’s: the declarative bargain, delivered by the query processor’s census, is precisely that the how belongs to the engine.',
            ],
            figures: [
              {
                caption:
                  'The query path. The statement walks down the engine — compiled, costed, executed, then into the storage manager where access is checked and pages are served from memory or read from the disk — and the answer returns to the caller as a table; the transaction manager wraps the whole walk.',
                svg: db15QueryPathSvg(),
              },
            ],
          },
          {
            q: 'The lost hire. The instructor instance holds 4 rows at some moment. Two hires are processed concurrently: both programs read the count 4, both add one, and both write 5 back. What does the roster show, what should it show, and which sub-census owns the repair?',
            solution: [
              'Take the two programs as they run: each reads the same count, 4, before either write lands.',
              'So, each computes 4 + 1 = 5 and writes 5 — the second write overwrites the first instead of building on it.',
              'Now, read the roster: it shows 5 rows although two hires succeeded, and the correct instance is 6 rows, since $4 + 2 = 6$ — one hire has been lost inside the interleave.',
              'Check the census for the owner: this is an interaction between concurrent units of work, so the repair belongs to the transaction manager’s concurrency-control sub-census, whose duty is that concurrent executions proceed without conflict — the property is isolation.',
              'Hence the pattern to remember: concurrent read-modify-write on one shared value needs supervision, and the supervision is an engine duty rather than a caller duty — exactly the coordination the file-processing systems of Lesson 1.1 could not provide.',
            ],
          },
          {
            q: 'Tier placement. A firm has two populations of users. Its analysts want to run their own query tools against the database from their desktops. Its customers must reach the same data through a public web storefront, and a stolen store computer must not leak database credentials. Assign each population an architecture, and defend the storefront choice in the census’s own words.',
            solution: [
              'Take the analysts first: they are sophisticated users running their own tools, and the application — the tool plus its rules — can live at the client machine.',
              'So, the analysts fit the two-tier census: the application resides at the client and invokes database system functionality at the server machine through query-language statements.',
              'Now, the storefront is different in kind: a browser is a front end that holds no direct database calls, so it cannot hold credentials either.',
              'Check the three-tier census against the requirement: the client acts as a mere front end, the business logic — and with it every credential — lives in the application server, and the application server alone communicates with the database system at the back end.',
              'Hence the assignment: analysts two-tier, storefront three-tier. The security argument is structural — what the front end never holds, a thief can never take from it — and the census adds that three-tier designs also give better performance.',
            ],
            figures: [
              {
                caption:
                  'The architecture census, read for placement: the analysts’ tools fit the middle column, where the application lives at the client; the storefront fits the right column, where the front end holds no database calls and the business logic lives in the application server.',
                svg: db15ArchitectureSolSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The full-engine audit. One working day: (i) the administrator issues create table instructor (ID, name, dept_name, salary); (ii) an analyst runs select name from instructor; (iii) at mid-afternoon the machine crashes during a multi-step update after its first write has landed. Audit all 3 events — name every component and sub-component that acts, and the property at stake in event (iii).',
            solution: [
              'Take event (i) first: a DDL statement is a definition, not a query — it takes the side door, and the DDL interpreter records the 4-column definition in the data dictionary, the storage-side metadata structure; no data file is written.',
              'So, event (ii) is the query path proper: the DML compiler builds the plan, the optimizer picks the lowest-cost one, the interpreter executes it, and the storage manager — authorization check, then the buffer manager on a hit or the file manager on a miss — reads the data files that hold the instructor relation.',
              'Now, event (iii): the first write of a multi-step unit has landed and the machine dies mid-unit — the database is caught between consistent states.',
              'Check the property at stake: all-or-none — atomicity. A failed unit must leave no effect, so the recovery manager restores the state that existed before the unit started, while durability is the mirror duty for units that had already committed.',
              'Check the census’s span during the crash as well: concurrency control was idle because only one unit was running, the query processor had finished its work, and the pages were mid-flight on the storage side — the recovery sub-census is the only line that can put the state back.',
              'Hence the audit’s shape: one definition filed, one query planned and answered, one crash unwound — and all 3 components, $4 + 3 + 3 = 10$ sub-components among them, earn their census line in a single ordinary day.',
            ],
            figures: [
              {
                caption:
                  'The query path, read with its side door: DDL statements such as create table skip the compiler and go straight to the DDL interpreter, while the query path proper runs down the spine — the audit’s three events walk this one figure in different directions.',
                svg: db15QueryPathSvg(),
              },
            ],
          },
          {
            q: 'The history echo, argued. Name the ancestors of the relational model and the year of the turn. Then argue, in two steps, why the engine census explains the relational victory — and why the NoSQL movement’s eventual-consistency line is best read as a trade against one specific census line.',
            solution: [
              'Take the ancestors first: the 1950s and early 1960s were the magnetic-tape era of sequential processing, and the late 1960s and early 1970s brought hard disks, direct access, and with them the network and hierarchical models, in which programmers navigated lists and trees themselves and carried efficiency in their own heads.',
              'So, the turn: Codd’s 1970 landmark paper defined the relational model and nonprocedural querying — say what, not how — a bargain users could not refuse if the engine could keep it.',
              'Now, the census argument, step one: nonprocedural access is only usable when the engine owns the planning — the DML compiler and the query optimizer are the organs that make the declarative bargain affordable, which is why the early performance doubts dissolved only after System R at IBM Research and Ingres at Berkeley built efficient relational engines, and why the relational model was competitive even on speed by the early 1980s.',
              'Check step two against the NoSQL line: those systems traded away strict consistency for scalability and availability, adopting eventual consistency — distributed copies may disagree so long as they converge in the absence of further updates — which is a direct trade against the transaction manager’s census, and the 2010s partially reversed it as the systems added back stricter consistency and higher-level querying.',
              'Hence the thesis you can carry to an aptitude answer: whoever owns the optimizer owns the ergonomics, and whoever keeps the transaction census owns the trust — the engine census is the argument the whole history runs on.',
            ],
          },
        ],
      },
    ],
  },
]
