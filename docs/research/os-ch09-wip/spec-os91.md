# SPEC seat # SPEC9.1 — 'Protection Domains and Access Matrices' (part files part-os91-a/b/c.ts, blocks91a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-protection-domains-access-matrices, number 9.1. Sources: cs-os-osc10e-ch16-17 (the banked extract osc-ch16-17-sec-prot-ref.txt, OSC 10e ch.17 'Protection') + cs-os-hlw3e-ch7 (hlw-ch7-users-auth-ref.txt — the setuid/effective-uid echo).

**Arc (sections):**
1. Opening — ch.8 walked the craft with the guard barely visible; this chapter faces the guard itself. Protection = the INTERNAL law (what may touch what); security = the EXTERNAL war (9.2). Mechanism vs policy: the split that makes both thinkable. Least privilege (need-to-know) as the organizing principle.
2. THE RING LADDER (banked 17.3): x86's four rings 0-3, mainstream systems use two (kernel 0, user 3); the ring law (ring i a subset of ring j for j < i; Bell-LaPadula's concentric fashion); the GATES — the syscall instruction, traps and interrupts shift execution into the predefined guarded path; OUR OWN gate arithmetic: 4 syscalls + 1 timer interrupt = 5 crossings (the mode-bit census of ch.1 priced again).
3. THE DOMAIN (banked 17.4): a domain = a set of <object, rights> pairs; processes run in domains; the UNIX echo — a process's domain includes its uid/gid identity and open files; domain switching when policy allows.
4. THE ACCESS-MATRIX ROSTER (OUR OWN, the seat's first engine — NOT the book's F1/F2/F3-printer example): D1 build service, D2 billing service, D3 night auditor, D4 on-call engineer × ledger.txt, rates.txt, invoice.txt, tape drive, log stream — 20 cells, 14 non-empty; D4 shares D1's ledger/rates rights AND is strictly wider on tape (append → read+append); the row question (rates.txt writers: D1+D4) and the column question (log-stream appenders: D3+D4).
5. READING IT TWO WAYS (OUR OWN derivations, the seat's second engine): the column view = the ACCESS-CONTROL LIST per object (ledger 4, rates 4, invoice 2, tape 2, log 2 = 14 grand total); the row view = the CAPABILITY LIST per domain (D1 3, D2 3, D3 4, D4 4 = 14 grand total — the same matrix two ways); the trade: the ACL revokes cheaply and answers 'who may touch this object'; the capability answers 'what may this process touch' and delegates cheaply.
6. THE COPY-AND-SWITCH PORTALS (OUR OWN walk, banked 17.5 semantics): copy(right, Di → Dj) only when the (Di, Dj) cell says transfer; switch only when it says switch; the walk — D4 transfers its tape read+append into D2's empty cell; a switch is a capability rebind, ZERO hardware crossings.
7. REVOCATION (OUR OWN census + banked 17.7): revoke one right — the ACL way (edit the column: one place) vs the capability way (chase every holder); worst case without back-pointers touches all 14 non-empty cells; with indirection, 1; the Linux echo — the setuid bit (HLW: the effective vs real uid of ch.2's fork) as a domain switch priced.
8. THE POLICY FAMILIES (banked 17.8-17.12): RBAC (privileges to roles, the Solaris facility), MAC (labels rule), capability systems (the right IS the unforgeable token), language-based (Java's type-safety checks — protection moved into the compiler).
9. Close: the matrix is the mechanism; who fills it is the war — 9.2's subject. GATE lens: 'protection, access matrix' is a named UGC NET U5 line; the ring law and the ACL-vs-capability trade are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os9.txt section A):** the ring census (4 defined / 2 used, the 5 crossings); the 4×5 roster (14 non-empty; D4 = D1 plus more on tape); the row/column questions; the ACL [4,4,2,2,2] and capability [3,3,4,4] totals (14 both ways); the copy/switch walk (D2 tape becomes read+append; 0 hardware crossings); the revocation census (14 worst case, 1 with back-pointers).

**Quiz key (V-OS91): [1, 2, 0, 4, 3]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE RING LADDER — the concentric rings 0-3 with the two used, the gate arrows; (2) THE ACCESS MATRIX — the 4×5 grid with the 14 filled cells readable; (3) THE TWO READINGS — the same matrix split into a column (ACL) and a row (capability) view. SOLUTION figures (2-3): the copy-and-switch portals panel; the revocation chase; the ring-crossing walk.

**Illustrations:** Illustration 1 read the matrix aloud; Illustration 2 the ACL/capability split; Illustration 3 the transfer walk. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os91RingLadderSvg()`, `os91AccessMatrixSvg()`; part-b: `os91TwoReadingsSvg()`, `os91PortalsSvg()`; part-c: `os91RevocationSvg()`.

---
