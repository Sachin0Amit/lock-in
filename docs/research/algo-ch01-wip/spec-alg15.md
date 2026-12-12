# SPEC seat # SPEC1.5 — 'Expressing Algorithms: Pseudocode, Flowcharts, Trace Tables' (part files part-alg15-a/b/c.ts, blocks15a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id alg-expressing-algorithms, number 1.5. Sources: cs-alg-clrs3e-ch1-2 (the banked extract clrs-ch1-2-ref.txt — 2.1's pseudocode conventions) + cs-alg-skiena3e-ch1 (the banked extract skiena-ch1-ref.txt — 1.3's 'expressing algorithms' and the three ways).

**Arc (sections):**
1. Opening — a designed algorithm still has to be WRITTEN so a machine (or another human) can execute it without guessing; this seat owns the expression layer every syllabus asks by name.
2. THE PSEUDOCODE CONVENTIONS (banked CLRS 2.1): indentation as block structure; 'for j = 2 to A.length' inclusive, downto as reverse; while and repeat-until; multiple assignment; variables local to procedures; A[i] indexing and the A.length dot-attribute; object.attribute compound data; parameters by value; return; the error-handling honesty (the index is not checked — the caller is responsible); short-circuit AND/OR.
3. THE 9618 CENSUS (banked exam line): IDENTIFIERS (self-documenting, case-sensitive, letters/digits/underscore, never starting with a digit), ASSIGNMENT (the left arrow or :=, never the equals of comparison), CONSTANTS, VARIABLES, the DATA TYPES census (INTEGER, REAL, CHAR, STRING, BOOLEAN), the three control structures (SEQUENCE, SELECTION with IF-THEN-ELSE/CASE, ITERATION with while/repeat-until/for).
4. THE FLOWCHART CENSUS (banked): TERMINAL (rounded rectangle), PROCESS (rectangle), INPUT/OUTPUT (parallelogram), DECISION (diamond, one flow in two out), FLOW LINES (arrows, downward/rightward), CONNECTOR (small circle) — the mark-scheme census drawn.
5. THE TRACE TABLE (the seat's engine, OUR OWN): the maximum-finding walk over the readings [23, 71, 45, 9, 88, 56, 34] — row by row (2, 71, 23, update), (3, 45, 71, hold), (4, 9, 71, hold), (5, 88, 71, update), (6, 56, 88, hold), (7, 34, 88, hold) — closing at best = 88, position 5; the table's columns carry the variable values; the type row rides the table (reading: INTEGER, best: INTEGER, i: INTEGER, the update flag: BOOLEAN).
6. THE THREE EXPRESSIONS (OUR OWN narration): the same maximum hunt written in English ('keep the largest seen so far'), in pseudocode (the 5-line for-loop), and as a flowchart — the trace table audits any of them; the audit trail feeds 1.2's invariant proofs. Close: this book's working language is CLRS pseudocode; GATE/9618/IB lens: the conventions, the data types and the trace table are repeat marks with direct answers.

**Pinned witnesses you may print (all engine-verified in pins-alg1.txt section E):** the CLRS conventions census; the 9618 census; the flowchart symbol census; the trace table (all six rows + best 88 at position 5); the three-expressions census.

**Quiz key (V-ALG15): [2, 4, 3, 0, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FLOWCHART — the maximum hunt drawn with the full symbol census (terminal, process, decision diamond, flow lines); (2) THE TRACE TABLE — the six engine rows as a drawn grid with the two update rows highlighted. SOLUTION figures (2-3): the symbol gallery (six symbols with their names); the pseudocode-to-flowchart correspondence panel (each pseudocode line beside its symbol); the running-sum trace (a second trace table for the summation variant).

**Illustrations:** Illustration 1 the hunt flowcharted; Illustration 2 the table traced; Illustration 3 the three expressions compared. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `alg15FlowchartCensusSvg()`; part-b: `alg15TraceTableSvg()`, `alg15SymbolGallerySvg()`; part-c: `alg15ThreeExpressionsSvg()`.

---
