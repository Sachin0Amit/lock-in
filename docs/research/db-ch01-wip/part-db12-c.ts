import type { Block } from '../../../src/data/library/types'

/* part-db12-c.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'.
   Last third: the keys preview (what makes a row addressable), the close
   (the contract the rest of the book engineers), then the quiz (V-DB12,
   key [1,4,2,3,0]) and the exercises. Builder db12RelationalCensusSvg is
   defined here and used by the keys exercise; the part-a and part-b
   builders are re-used in exercise solutions after concatenation. */

export function db12RelationalCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const data: [string, string, string, string][] = [
    ['2201', 'R. Rao', 'Physics', '58,000'],
    ['2202', 'M. Iyer', 'Comp. Sci.', '71,000'],
    ['2203', 'S. Nair', 'History', '64,000'],
    ['2204', 'K. Bose', 'Comp. Sci.', '88,000'],
    ['2205', 'T. Menon', 'Music', '67,500'],
  ]
  const head = ['ID', 'name', 'dept_name', 'salary']
  const headX = [100, 205, 345, 490]
  const headCells = head
    .map(
      (h, i) =>
        `<text x="${headX[i]}" y="59" text-anchor="middle" ${font} font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${h}</text>`
    )
    .join('')
  const vlines = [140, 270, 420]
    .map(x => `<line x1="${x}" y1="40" x2="${x}" y2="220" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const rows = data
    .map((r, i) => {
      const y = 70 + i * 30
      const idCell = `<rect x="61" y="${y + 1}" width="78" height="28" fill="#7c3aed" fill-opacity="0.10"/>`
      const texts =
        `<text x="100" y="${y + 19}" text-anchor="middle" ${font} font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[0]}</text>` +
        `<text x="150" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[1]}</text>` +
        `<text x="280" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[2]}</text>` +
        `<text x="430" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[3]}</text>`
      const sep = `<line x1="60" y1="${y + 30}" x2="560" y2="${y + 30}" stroke="#94a3b8" stroke-width="1"/>`
      return idCell + texts + sep
    })
    .join('')
  return (
    `<svg viewBox="0 0 760 304" role="img" aria-label="The relational census on the instructor relation: the whole table is the relation, its 4 columns are the attributes, the 5 rows are the tuples of the instance at time t2, and the ID column is the addressable one">` +
    `<text x="310" y="22" text-anchor="middle" ${font} font-size="13" fill="#1e293b">relation — instructor · one table of the database</text>` +
    `<rect x="60" y="40" width="500" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    headCells +
    `<rect x="60" y="40" width="500" height="180" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<line x1="60" y1="70" x2="560" y2="70" stroke="#2563eb" stroke-width="1.5"/>` +
    vlines +
    rows +
    `<line x1="60" y1="236" x2="560" y2="236" stroke="#2563eb" stroke-width="1"/>` +
    `<text x="310" y="254" text-anchor="middle" ${font} font-size="12" fill="#2563eb">attributes — the columns · degree 4</text>` +
    `<line x1="576" y1="70" x2="576" y2="220" stroke="#059669" stroke-width="1"/>` +
    `<text x="594" y="145" text-anchor="middle" transform="rotate(-90 594 145)" ${font} font-size="12" fill="#059669">tuples — the rows · cardinality 5 at time t₂</text>` +
    `<text x="60" y="286" ${font} font-size="12" fill="#7c3aed">the ID attribute — one value names at most one tuple: the keys doorstep</text>` +
    `</svg>`
  )
}

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'What Makes a Row Addressable: the Keys Preview',
  },
  {
    kind: 'para',
    text: 'Run the database for a moment and feel the problem. The personnel office sends one instruction: raise the salary of the new Music hire. The system is holding the $t_2$ instance — 5 tuples — and the instruction names exactly one of them. By what? Not by position, because relations promise no positions: tuples come and go, and the system never promises that the Music hire is the fifth row today or any particular row tomorrow. Not by the whole tuple, because to check the whole tuple you must already have found it. The instruction works only because some attribute’s value names the row: ID 2205. Addressability — the power of one value to pick out one tuple — is not a luxury; it is what every update, every deletion and, later, every join quietly presupposes.',
  },
  {
    kind: 'para',
    text: 'Name the power precisely. A **candidate key** is an attribute, or a set of attributes, whose values name at most one tuple of the relation — no two tuples ever share a key value. In instructor, ID qualifies: the five tuples of the $t_2$ instance carry five distinct IDs, and, more strongly, the database is run so that no future instance will ever repeat one. The name attribute does not qualify, and the reason is instructive: nothing in the schema prevents two instructors from sharing a name — our own university could hire a second R. Rao next year — so a name value names at most one tuple only by accident of the current instance, and keys must hold by promise, not by luck. That is the whole grammar of the idea: a key is a promise the schema makes, and the current instance is merely the promise’s most recent evidence.',
  },
  {
    kind: 'formula',
    name: 'The addressability contract (the doorstep of chapter 2)',
    latex: '\\text{ID} \\rightarrow \\text{name},\\ \\text{dept\\_name},\\ \\text{salary}',
    note: 'Read: an instructor’s ID determines the rest of the tuple. Chapter 2 turns this arrow into the exact theory — superkeys, candidate keys, primary keys — and the normalization chapters build on it; here it stands as the preview: one attribute, chosen by the schema, that addresses every tuple.',
  },
  {
    kind: 'para',
    text: 'Notice where the key declaration lives in the contract. The statement that ID is a candidate key is part of the schema — a promise about every future instance, exactly like the attribute list itself. Whether the current instance honors the promise — no duplicate IDs among the 5 tuples — is an instance fact, checked and re-checked as tuples come and go. The split has teeth. If the Thursday hire had been recorded with the ID 2201 by mistake, the write would have to be refused or flagged: the instance would violate the schema’s uniqueness promise, and a system that accepted it would be breaking the very thing that makes an instruction like ‘update the tuple with ID 2201’ unambiguous. Integrity, which lesson 1.1 named as one of the file world’s honest gaps, here shows its first working face: a promise declared once, enforced on every write.',
  },
  {
    kind: 'para',
    text: 'A second addressability story hides in the same table. Every instructor carries a dept_name value, and that value is itself addressed by the department relation the university database certainly holds — one tuple per department, with its own key. The shared value is the relationship: this is the value-matching idea of the relational spine, now seen from the addressing side. Chapter 2 gives both stories their exact machinery — keys on one side, the matching discipline on the other — and the design question that follows (which arrangement of facts keeps every fact stored once?) is the normalization arc of the middle of this book. That question, asked on a two-file payroll, opened this chapter. Asked on schemas, it organizes chapters to come. The doorstep is exactly here.',
  },
  {
    kind: 'heading',
    text: 'The Contract the Rest of the Book Engineers',
  },
  {
    kind: 'para',
    text: 'Set the four terms of this lesson side by side and they braid into one sentence. The **schema** is the promise — the type, declared once, changed deliberately. The **instance** is the moment — the values at an instant, replaced by the next write. The **data model** is the language the promise is written in — and the census named four families, with the relational family as the spine: relations the tables, attributes the columns, tuples the rows. And the keys preview is the clause that keeps every promise addressable: one attribute, chosen by the design, that names at most one tuple. Everything else this book does — the architecture lesson next, the algebra, the SQL, the normalization, the transactions — is engineering built to keep that one sentence standing while millions of writes land on it.',
  },
  {
    kind: 'para',
    text: 'The very next lesson splits the promise into layers. A real database is described at three levels — the physical schema (how the data actually lives in files, a story that bottoms out in the Operating Systems book’s chapter 7), the conceptual schema (the logical whole — what this lesson has simply been calling the schema), and the external views (what each user sees) — and the split buys the two data independences: the physical level changes without breaking the conceptual, the conceptual changes without breaking the views. SQL arrives on the same rhythm: its DDL declares schemas, its DML reads and writes instances, and chapter 3 makes that language live. Notice that every one of those sentences is a sentence about this lesson’s contract — layers of promise, kinds of change, a language for each. Hold the type and the moment apart, and the whole architecture of the subject falls into place; confuse them, and none of it makes sense.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing trap, one last time',
    text: 'The schema-versus-instance distinction is a repeat MCQ across GATE CSE Section 9 and UGC NET Unit 4 papers, and it always arrives in some costume of one question: ‘Which of the following changes when a row is inserted / a value is updated / a row is deleted?’ — the instance, only the instance; the schema moves only by design. The mirror costume: ‘The overall design of the database is called the —’ the schema; ‘the content at a particular moment is the —’ the instance. Both costumes, one key: the frame versus tonight’s picture. If you can answer both costumes without hesitation, this lesson’s ground is held.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The instructor relation of a university database moves from 4 tuples at time $t_1$ to 5 tuples at time $t_2$ because one instructor is hired. No design decision is taken between the two moments. Which statement is true?',
        options: [
          'Both the schema and the instance changed.',
          'The instance changed; the schema did not.',
          'The schema changed; the instance did not.',
          'Neither changed, because no relation was created or dropped.',
          'The schema must be re-declared whenever a tuple is inserted.',
        ],
        answer: 1,
        explain:
          'A hire is an insertion — an instance event: the set of stored tuples moved from 4 at $t_1$ to 5 at $t_2$, and that set is exactly what the instance is. The schema — the 4-attribute frame ID, name, dept_name, salary — held unchanged, because no column, name, type or rule was touched. Option 0 fails by adding a schema change that never happened: the design is a separate, deliberate act. Option 2 reverses the truth — the design stood still while the content moved. Option 3 fails because the tuple count demonstrably changed, and the tuple count is an instance fact. Option 4 fails by confusing the two sides’ languages: inserting a tuple is data manipulation, while re-declaring the frame is definition — the DML and the DDL of lesson 1.3’s language census never mix.',
      },
      {
        q: 'In the programming-language analogy for the type-vs-value contract, a database schema corresponds to which artifact of the program?',
        options: [
          'The values the variables hold at one instant during a run',
          'The program’s printed output',
          'The loop counters as the program runs',
          'A single assignment statement',
          'The variable declarations together with their type definitions',
        ],
        answer: 4,
        explain:
          'The contract maps the database pair onto the programming pair: the schema is the type — the variable declarations along with their type definitions, written once at design time; the instance is the values those variables hold at a point in time. Option 0 is the other half of the analogy — it describes the instance, not the schema. Option 1 fails: printed output is data derived from values, not the design that shapes them. Option 2 fails: running counter values are momentary — instance territory, different on every iteration. Option 3 fails: an assignment changes one value — an update, an instance event — and never touches the declarations.',
      },
      {
        q: 'Which of the following is NOT one of the four data-model families censused in this lesson?',
        options: [
          'Hierarchical',
          'Network',
          'Temporal',
          'Relational',
          'Object-based',
        ],
        answer: 2,
        explain:
          'The census of this lesson banks four families: relational (the spine — tables), hierarchical (the ancestor — trees of records, one parent each), network (the ancestor — records joined by many explicit links) and object-based (state, identity and behavior as objects). Temporal is the odd one out: it is one of the enhanced families that lesson 1.4 censuses — time-stamped facts, a later widening of the map — not one of the four opening families. Each distractor fails to be the exception because each is a census family in its own right: hierarchical is the tree ancestor, network is the linked ancestor, relational is the spine itself, object-based is the fourth family — temporal alone was never in this lesson’s census.',
      },
      {
        q: 'In the relational census, one row of the instructor table — one instructor’s stored values — is called what?',
        options: [
          'An attribute',
          'A relation',
          'A schema',
          'A tuple',
          'A degree',
        ],
        answer: 3,
        explain:
          'The relational census is a three-way dictionary: relation = the whole table; attribute = one column; tuple = one row — one stored fact, one value per attribute, in the schema’s order. A single instructor’s stored values therefore form one tuple. Option 0 fails: an attribute is a column, one named slot of the type. Option 1 fails: the relation is the entire instructor table, not one row of it. Option 2 fails: the schema is the design — the attribute list — not any piece of content. Option 4 fails: the degree is not a thing in the table at all; it is a count — the number of attributes, 4 for instructor, and a schema fact.',
      },
      {
        q: 'The instructor relation has 4 attributes. Its instance holds 4 tuples at $t_1$ and 5 tuples at $t_2$. Which pairing is correct?',
        options: [
          'Degree 4 is a schema fact; cardinality moving 4 → 5 is an instance fact.',
          'Degree 4 is an instance fact; cardinality moving 4 → 5 is a schema fact.',
          'Both degree and cardinality are schema facts.',
          'Both degree and cardinality are instance facts.',
          'Cardinality is fixed by the schema at 4.',
        ],
        answer: 0,
        explain:
          'Degree counts attributes — instructor has 4 — and the attribute list belongs to the schema, so the degree is the same at every moment. Cardinality counts tuples at one moment — 4 at $t_1$, 5 at $t_2$ — and tuple counts live in the instance, moved by insertions and deletions. Option 1 swaps the two sides. Option 2 fails because the cardinality demonstrably moved between the two moments, and the schema never did. Option 3 fails because the degree survived $t_1$ to $t_2$ unchanged — exactly the behavior of a schema fact. Option 4 fails twice over: the fixed number 4 belongs to the degree, and nothing in any schema fixes a row count — instances are moments, and moments vary.',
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
            q: 'For each statement about the instructor relation, classify it as a fact about the schema or as a fact about an instance: (a) the relation has 4 attributes, named ID, name, dept_name and salary; (b) at time $t_1$ the relation holds 4 tuples; (c) at time $t_2$ it holds 5 tuples; (d) the tuple new at $t_2$ carries ID 2205; (e) the salary attribute stores numeric values.',
            solution: [
              'Take the contract as the sorting rule: the schema is the type — names, shapes and rules, the same at every moment; the instance is the values at one particular moment.',
              'So, statements about the frame — (a) the 4-attribute list itself, and (e) the type of value the salary slot may hold — are schema facts: they describe the design, not any snapshot.',
              'Now, statements that count or describe the rows at a given time — (b) 4 tuples at $t_1$, (c) 5 tuples at $t_2$, (d) which ID the newly inserted row carries — are instance facts: each is read off one moment and differs or fails at another.',
              'Check the walk between the two moments: the tuple count moved $4 \\rightarrow 5$ while the attribute list stood still — exactly the split the classification claims.',
              'Hence the sort: schema — (a), (e); instance — (b), (c), (d).',
            ],
            answer: 'Schema: (a), (e). Instance: (b), (c), (d).',
            figures: [
              {
                caption: 'The frame against the moments: the declared 4-attribute schema (the blue band) held while the instance grew from 4 tuples at $t_1$ to 5 at $t_2$ — every classified statement reads off one side or the other.',
                svg: db12SchemaInstanceSvg(),
              },
            ],
          },
          {
            q: 'Lesson 1.1 priced the file problem on a two-file payroll: payroll.txt with 6 rows of (name, address, salary) and benefits.txt with 6 rows of (name, address, plan). (a) State the implicit schema of each file. (b) State what the instances are. (c) Explain why the file world could not enforce its schemas — and what the database changes.',
            solution: [
              'Take payroll.txt first: every one of its 6 rows carries 3 fields — name, address, salary — in a fixed order; that repeating shape is an implicit schema: payroll.txt(name, address, salary).',
              'So, by the same reading, benefits.txt has the implicit schema benefits.txt(name, address, plan) — also 3 fields per row.',
              'Now, the instances are the actual row sets at whatever moment you read: the 6 rows of name, address and salary and the 6 rows of name, address and plan — 12 rows across the two files.',
              'Check the failure: nothing declares the frame. Each parsing program carries its own private picture of the columns, so a program with a stale picture reads the rows as garbage, silently — and the duplicated address column ($d = 2$ copies of each address) rides both files with no authority to reconcile them.',
              'Hence the database’s repair: it makes the schema a first-class, declared object and refuses every write that does not fit the frame — one fact stored once, with an enforcement authority behind it.',
            ],
            answer:
              'payroll.txt(name, address, salary); benefits.txt(name, address, plan); the row sets are the instances; no declaration, so no enforcement — the schema lived implicitly inside each reader.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The instructor relation holds 4 tuples at time $t_1$. Between $t_1$ and $t_2$ one instructor is hired; between $t_2$ and $t_3$ one instructor retires; between $t_3$ and $t_4$ one instructor’s salary value is rewritten. State the cardinality at each of the four moments, state the degree throughout, and classify each of the three events as an instance event or a schema event.',
            solution: [
              'Take the pinned walk as the base: cardinality 4 at $t_1$; the hire inserts one tuple, so the cardinality is 5 at $t_2$.',
              'So, the retirement deletes one tuple: $5 - 1 = 4$, which is the cardinality at $t_3$.',
              'Now, the raise rewrites a value already stored — no tuple enters or leaves — so the cardinality stays 4 at $t_4$.',
              'Check the degree: it counts attributes, and instructor has 4 at every moment; no event touched a column, name or type, so the degree stood at 4 from $t_1$ through $t_4$.',
              'Hence all three events — insertion, deletion, update — are instance events; no schema event occurred anywhere in the walk.',
            ],
            answer:
              'Cardinality 4 → 5 → 4 → 4 across $t_1$ to $t_4$; degree 4 throughout; three instance events, zero schema events.',
          },
          {
            q: 'Match each description to its family from the model census, and name the family this book uses as its spine: (a) records arranged in a tree, each record with at most one parent; (b) records joined by explicit many-to-many links; (c) data in tables whose rows relate by matching values, with no pointers; (d) state and behavior wrapped together in units with identity. Then state which two families the census calls the ancestors, and which historical event separated the ancestors from the spine.',
            solution: [
              'Take the census: 4 families — relational the spine, hierarchical and network the ancestors, object-based the fourth.',
              'So, (a) one-parent trees → hierarchical; (b) linked records with many-to-many joins → network; (c) value-matched tables → relational; (d) identity plus behavior → object-based.',
              'Now, the spine of this book is the relational family — in census words: relations the tables, attributes the columns, tuples the rows.',
              'Check the history: the two ancestors arose with the hard disks of the late 1960s; Edgar Codd’s 1970 paper defined the relational model with nonprocedural querying; by the early 1980s the spine had overtaken and replaced the ancestors.',
              'Hence the mapping (a) hierarchical, (b) network, (c) relational, (d) object-based; the ancestors are hierarchical and network; the 1970 relational turn is the divide.',
            ],
            answer:
              'Hierarchical, network, relational, object-based; spine = relational; ancestors = hierarchical and network; Codd’s 1970 paper, with dominance by the early 1980s.',
            figures: [
              {
                caption: 'The census board the classification walks across: hierarchical and network above (the ancestor families — tree records, linked records), the relational spine across the middle, object-based folded back beneath.',
                svg: db12ModelCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The instance of instructor at $t_2$ holds 5 tuples with the IDs 2201, 2202, 2203, 2204 and 2205. (a) Explain why ID serves as a candidate key while name does not. (b) Classify the key declaration and its compliance: which side of the type-vs-value contract does each live on? (c) What exactly would break if the system allowed a second tuple with ID 2205?',
            solution: [
              'Take the definition: a candidate key is an attribute (or set of attributes) whose values name at most one tuple — no two tuples share a key value, ever.',
              'So, ID qualifies: the 5 tuples of the $t_2$ instance carry 5 distinct IDs, so one ID value addresses exactly one instructor. Name does not qualify: nothing in the schema prevents two instructors sharing a name — a second R. Rao is a perfectly legal tomorrow — so a name value names at most one tuple only by luck of the current instance, and keys must hold by promise, not luck.',
              'Now, the classification: the declaration that ID is a candidate key is part of the schema — a promise about every future instance; whether the current instance complies (no duplicate IDs among the 5 tuples) is an instance fact, re-checked as tuples come and go.',
              'Check the breach: with two tuples carrying ID 2205, the instance violates the schema’s uniqueness promise — and the instruction to update the tuple with ID 2205 no longer names one row, so addressability itself breaks; a well-run system refuses or flags the second write.',
              'Hence ID is a key by declaration and by compliance, name is not a key at all, and a duplicate ID breaks the addressing that every update presupposes — the exact machinery chapter 2 builds: superkeys, candidate keys, primary keys.',
            ],
            answer:
              'ID names at most one tuple (5 distinct IDs at $t_2$); the declaration is a schema-side promise, compliance an instance fact; a duplicate 2205 would break uniqueness and with it addressability.',
            figures: [
              {
                caption: 'The census panel behind the addressability walk: relation instructor with its 4 attributes and the 5 tuples of the $t_2$ instance — the ID column (violet) is the attribute whose values name single tuples.',
                svg: db12RelationalCensusSvg(),
              },
            ],
          },
          {
            q: 'A colleague reports: ‘the database changed on Thursday, so we must update the schema.’ The instructor relation had moved from 4 tuples at $t_1$ to 5 at $t_2$ (one hire), with no design decision taken. (a) What, precisely, changed on Thursday? (b) Give the census words for the 5-row object, its columns and its rows. (c) State the degree and the cardinality at $t_2$, classifying each as a schema or an instance fact. (d) State what would have to happen for the colleague’s claim to be true.',
            solution: [
              'Take the event literally: one hire — a tuple insertion. What changed is the instance: the set of stored values at the moment, now 5 tuples instead of 4.',
              'So, the schema — instructor(ID, name, dept_name, salary), a 4-attribute frame — was untouched: no column, name, type or rule moved.',
              'Now, the census words: the whole 5-row object is a relation; its 4 columns are attributes; each of its rows — the 5 stored facts — is a tuple.',
              'Check the counts: degree = 4, fixed by the attribute list — a schema fact, the same at every moment; cardinality = 5 at $t_2$ — an instance fact, up from 4 at $t_1$.',
              'Hence the colleague is wrong about Thursday: an instance event never requires a schema change. For the claim to be true, a design decision would be needed — say, adding an email attribute — a schema event, rare and deliberate, and exactly the kind of change the next lesson’s layers exist to absorb.',
            ],
            answer:
              'The instance changed (4 → 5 tuples); a relation of 4 attributes and 5 tuples; degree 4 (schema fact), cardinality 5 at $t_2$ (instance fact); only a design decision — e.g. adding an attribute — changes the schema.',
          },
        ],
      },
    ],
  },
]
