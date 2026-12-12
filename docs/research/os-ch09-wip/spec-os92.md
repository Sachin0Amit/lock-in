# SPEC seat # SPEC9.2 — 'The Security Mechanism Census' (part files part-os92-a/b/c.ts, blocks92a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-security-mechanism-census, number 9.2. Sources: cs-os-osc10e-ch16-17 (the banked extract osc-ch16-17-sec-prot-ref.txt, OSC 10e ch.16 'Security') + cs-os-hlw3e-ch7 (hlw-ch7-users-auth-ref.txt — the passwd/shadow/PAM practice craft).

**Arc (sections):**
1. Opening — 9.1 built the guard's law; now the attackers arrive. The FIVE potential violations census (banked 16.1): breach of confidentiality (unauthorized READ), integrity (unauthorized MODIFICATION), availability (unauthorized DESTRUCTION), theft of service (unauthorized USE), denial of service (blocking legitimate use); threat = potential, attack = attempt.
2. THE PROGRAM-THREAT CENSUS (banked 16.2): the trojan horse (does more than it says), the trap/back door (the undocumented shortcut), the login spoofer (the fake prompt that eats passwords), the virus (attaches, needs a host), the worm (self-propagating, needs none).
3. THE SMASH (OUR OWN arithmetic, the seat's first engine): the stack frame — a 64-byte buffer, the saved frame pointer 8 bytes above it, the saved return address 8 above that (offset 72); an 80-byte input overflows by 16 = the saved FP + the return address (the smash span 80); the defense: the stack canary, a random value checked on return — a 64-bit canary means $2^{64}$ = 18,446,744,073,709,551,616 blind guesses.
4. THE SYSTEM/NETWORK THREATS (banked 16.3): the worm's arithmetic (the Morris Internet worm the named witness — it used the finger daemon), port scanning (the systematic knock), the DoS economics (the attacker spends less than the defender loses).
5. CRYPTOGRAPHY AS A TOOL (banked 16.4, THE CYBERSECURITY CROSS-REFERENCE DECLARED — census level only): symmetric (one shared key, fast, the distribution problem), asymmetric (the public/private pair — authentication and key distribution), the one-time pad named as the perfect-but-impractical end; the Cybersecurity book owns the theory — this seat owns what the MANAGER uses it for.
6. USER AUTHENTICATION + THE SALT (OUR OWN arithmetic, the seat's second engine): passwords, one-time passwords, biometrics (the false-positive/false-negative trade); the salt arithmetic — a 16-bit salt gives 65,536 variants per password (same password, different hashes); the dictionary economics: 10,000-word dictionary × 3 stored hashes = 10,000 trials unsalted vs 10,000 × 3 × 65,536 = 1,966,080,000 salted — a 196,608× multiplier.
7. THE LINUX PRACTICE CRAFT (banked HLW ch.7): /etc/passwd SEVEN fields (name, password, uid, gid, gecos, home, shell); /etc/shadow NINE fields (login, hash, lastchg, min, max, warn, inactive, expire, flag); the field-2 conventions (x → hash in shadow; * → login disabled; blank → NO password, the red flag); shadow is root-readable only; passwd/chfn/chsh run setuid root.
8. THE PAM STACK (OUR OWN walk, banked HLW 7.10 ground): the four-module stack — pam_securetty(required, pass) → pam_unix(required, pass) → pam_tally(required, pass) → pam_nologin(requisite, FAIL); the control census: required keeps counting, requisite stops the count; the walk — all four execute, the requisite aborts the login.
9. THE DEFENSE CENSUS (banked 16.6): virus protection (signature + heuristic), auditing/logging, intrusion detection (anomaly vs signature), the firewall (the perimeter and the DMZ), system hardening (patches, least services).
10. Close: the census is a checklist every OS runs — GATE lens: 'program threats, system and network threats, cryptography, user authentication' is a named UGC NET U5 line.

**Pinned witnesses you may print (all engine-verified in pins-os9.txt section B):** the five-violation census; the program-threat census; the smash arithmetic (64/8/8 → offset 72, span 80, the $2^{64}$ canary); the salt arithmetic (65,536 variants; 10,000 vs 1,966,080,000 trials; the 196,608× multiplier); the passwd 7-field and shadow 9-field censuses with the field-2 conventions; the PAM four-module stack with the requisite verdict; the defense census.

**Quiz key (V-OS92): [2, 4, 3, 1, 0]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FIVE VIOLATIONS — the census panel (read/modify/destroy/use/block); (2) THE SMASH — the stack frame with the 64-byte buffer, the saved FP at 64, the return address at 72, the 80-byte input arrow; (3) THE PAM STACK — the four modules with required/requisite verdicts. SOLUTION figures (2-3): the salt arithmetic panel (the same password, two hashes; the trial ledger); the shadow-field panel; the ring-to-DMZ defense ring.

**Illustrations:** Illustration 1 price the smash; Illustration 2 the salt multiplier; Illustration 3 the PAM verdict. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os92ViolationsSvg()`, `os92SmashSvg()`; part-b: `os92SaltSvg()`, `os92ShadowSvg()`; part-c: `os92PamStackSvg()`.

---
