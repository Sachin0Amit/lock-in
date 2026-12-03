#!/usr/bin/env python3
"""
superscript_handfix.py — companion to superscript_notation_fix.py (owner directive
2026-12-03: no visible caret powers anywhere in the authored books).

Handles the flagged residue the auto-pass cannot convert safely:
  - bare-LaTeX strings in plain RichText fields -> wrapped in $..$ (also repairs
    the pre-existing raw-TeX display defect, per the 2026-11-18 repair law)
  - nested / fractional / word exponents -> $..$ KaTeX in RichText fields
  - plain-rendered fields (concepts chips, book descriptions, SVG text,
    aria-labels) -> Unicode or rewording (never $..$)
  - dynamic SVG labels (2^${k} etc.) -> tiny supDigits() runtime helper

Runs BEFORE the auto-pass on pristine files. Every replacement reports its hit
count; zero hits for an expected pattern aborts the run.
"""
import sys

B = 'src/data/library/books'
R = 'docs/research'

# (files, old, new, min_total_hits)
FIXES = [
    # ---------- DLD ch-02 census family (live + part mirrors) ----------
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "'256 — 2^(2^3) = 2^8: each",
     "'256 — $2^{2^3} = 2^8$: each", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "'64 — 2^(2 · 3), one bit",
     "'64 — $2^{2\\cdot 3}$, one bit", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "'65,536 — 2^(2^4), the census",
     "'65,536 — $2^{2^4}$, the census", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "as 2^(2 · 3) = 2^6 = 64; the true form is 2 raised to (2^3), a tower",
     "as $2^{2\\cdot 3} = 2^6 = 64$; the true form is 2 raised to $2^3$, a tower", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "2^(2^4) = 65,536 — one variable too many",
     "$2^{2^4} = 65{,}536$ — one variable too many", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "Use the census formula 2^(2^n) to count",
     "Use the census formula $2^{2^n}$ to count", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "since 2^(2 · 2^n) = (2^(2^n))².",
     "since $2^{2\\cdot 2^n} = \\left(2^{2^n}\\right)^2$.", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts', f'{R}/dld-ch02-wip/part-dld21-c.ts'],
     "'n = 3: 2^(2^3) = 2^8 = 256; n = 4: 2^(2^4) = 2^16 = 65,536.'",
     "'n = 3: $2^{2^3} = 2^8 = 256$; n = 4: $2^{2^4} = 2^{16} = 65{,}536$.'", 1),
    # plain-rendered occurrences (concepts chips, SVG kw, aria-labels): reword
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts'] + [f'{R}/dld-ch02-wip/part-dld2R-a.ts'],
     "'2^(2^n) census'",
     "'double-exponential census'", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts'] + [f'{R}/dld-ch02-wip/part-dld2R-a.ts'],
     "the 2^(2^n) census;",
     "the double-exponential census;", 1),
    ([f'{B}/computer-science/digital-logic-design/ch-02.ts'] + [f'{R}/dld-ch02-wip/part-dld21-a.ts'],
     "'the 2^(2^n) function census'",
     "'the double-exponential function census'", 1),

    # ---------- DLD 2^E float form (live + part) ----------
    ([f'{B}/computer-science/digital-logic-design/ch-01.ts', f'{R}/dld-ch01-wip/part-dld14-a.ts'],
     "rewritten as 1.f × 2^E with an integer E",
     "rewritten as $1.f \\times 2^{E}$ with an integer E", 1),

    # ---------- world-history radiocarbon (live + part) ----------
    ([f'{B}/humanities/world-history/ch-01.ts', f'{R}/wh-ch01-wip/part-wh102.ts'],
     "(1/2)^(t/5730)",
     "$(1/2)^{t/5730}$", 8),
    ([f'{B}/humanities/world-history/ch-01.ts', f'{R}/wh-ch01-wip/part-wh102.ts'],
     "(1/2)^(50000/5730) \\u2248 0.00236",
     "$(1/2)^{50000/5730} \\approx 0.00236$", 4),
    ([f'{B}/humanities/world-history/ch-01.ts', f'{R}/wh-ch01-wip/part-wh102.ts'],
     "(1/2)^8.726 \\u2248 0.00236",
     "$(1/2)^{8.726} \\approx 0.00236$", 2),

    # ---------- foundation-chemistry bare LaTeX (live + part) ----------
    # scoped: the formula-card latex: copy on line ~1881 is already KaTeX source;
    # only the derivation statement copy needs the $..$ wrap
    ([f'{B}/chemistry/foundation-chemistry/ch-03.ts', f'{R}/fchem-ch03-wip/part-fchem3R.ts'],
     "statement: 'E_n = -\\\\frac{13.6}{n^2}\\\\ \\\\text{eV}'",
     "statement: '$E_n = -\\\\frac{13.6}{n^2}\\\\ \\\\text{eV}$'", 2),

    # ---------- advanced-algebra ch-01 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-01.ts'],
     "with the 2^(pq) law and functions with the n^m law, and",
     "with the $2^{pq}$ law and functions with the $n^m$ law, and", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-01.ts'],
     "compare 2^{pq} relations, of which only n^m are functions",
     "compare $2^{pq}$ relations, of which only $n^m$ are functions", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-01.ts'],
     "Expect roster reads, 2^{pq} and n^m counts",
     "Expect roster reads, $2^{pq}$ and $n^m$ counts", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-01.ts'],
     "result: '(g \\\\circ f)^{-1} = f^{-1} \\\\circ g^{-1} — the order",
     "result: '$(g \\\\circ f)^{-1} = f^{-1} \\\\circ g^{-1}$ — the order", 1),

    # ---------- advanced-algebra ch-02 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-02.ts'],
     "a \\\\cdot f(k) = a^2(k - \\\\alpha)(k - \\\\beta):\\\\quad a \\\\cdot f(k) > 0 \\\\iff k \\\\text{ outside the doors},\\\\quad a \\\\cdot f(k) < 0 \\\\iff k \\\\text{ between them}",
     "$a \\\\cdot f(k) = a^2(k - \\\\alpha)(k - \\\\beta):\\\\quad a \\\\cdot f(k) > 0 \\\\iff k \\\\text{ outside the doors},\\\\quad a \\\\cdot f(k) < 0 \\\\iff k \\\\text{ between them}$", 1),

    # ---------- advanced-algebra ch-03 bare-LaTeX results ----------
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '\\\\overline{z_1 \\\\pm z_2} = \\\\bar{z}_1 \\\\pm \\\\bar{z}_2, \\\\qquad \\\\overline{z_1 z_2} = \\\\bar{z}_1\\\\,\\\\bar{z}_2, \\\\qquad \\\\overline{z_1/z_2} = \\\\bar{z}_1/\\\\bar{z}_2, \\\\qquad \\\\overline{z^n} = (\\\\bar{z})^n'",
     "result: '$\\\\overline{z_1 \\\\pm z_2} = \\\\bar{z}_1 \\\\pm \\\\bar{z}_2, \\\\qquad \\\\overline{z_1 z_2} = \\\\bar{z}_1\\\\,\\\\bar{z}_2, \\\\qquad \\\\overline{z_1/z_2} = \\\\bar{z}_1/\\\\bar{z}_2, \\\\qquad \\\\overline{z^n} = (\\\\bar{z})^n$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "the seeds plus the four distribution laws \\\\overline{z_1 \\\\pm z_2}, \\\\overline{z_1 z_2}, \\\\overline{z_1/z_2}, \\\\overline{z^n} — conjugation",
     "the seeds plus the four distribution laws $\\\\overline{z_1 \\\\pm z_2}$, $\\\\overline{z_1 z_2}$, $\\\\overline{z_1/z_2}$, $\\\\overline{z^n}$ — conjugation", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '\\\\frac{1}{z} = \\\\frac{\\\\bar{z}}{a^2 + b^2} \\\\quad (= \\\\bar{z}/|z|^2 \\\\text{ once the modulus is named})'",
     "result: '$\\\\frac{1}{z} = \\\\frac{\\\\bar{z}}{a^2 + b^2} \\\\quad (= \\\\bar{z}/|z|^2 \\\\text{ once the modulus is named})$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '|z_1 z_2| = |z_1|\\\\,|z_2|, \\\\qquad |z_1/z_2| = \\\\frac{|z_1|}{|z_2|}, \\\\qquad |z^n| = |z|^n, \\\\qquad |\\\\bar z| = |z|'",
     "result: '$|z_1 z_2| = |z_1|\\\\,|z_2|, \\\\qquad |z_1/z_2| = \\\\frac{|z_1|}{|z_2|}, \\\\qquad |z^n| = |z|^n, \\\\qquad |\\\\bar z| = |z|$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '\\\\sqrt{a + bi} = \\\\pm(u + vi): \\\\quad u^2 = \\\\tfrac{r+a}{2}, \\\\; v^2 = \\\\tfrac{r-a}{2}, \\\\; r = \\\\sqrt{a^2+b^2}, \\\\; \\\\mathrm{sign}(u)\\\\,\\\\mathrm{sign}(v) = \\\\mathrm{sign}(b)'",
     "result: '$\\\\sqrt{a + bi} = \\\\pm(u + vi): \\\\quad u^2 = \\\\tfrac{r+a}{2}, \\\\; v^2 = \\\\tfrac{r-a}{2}, \\\\; r = \\\\sqrt{a^2+b^2}, \\\\; \\\\mathrm{sign}(u)\\\\,\\\\mathrm{sign}(v) = \\\\mathrm{sign}(b)$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: 'z = x + iy = |z|(\\\\cos\\\\theta + i\\\\sin\\\\theta), \\\\qquad |z| = \\\\sqrt{x^2+y^2}'",
     "result: '$z = x + iy = |z|(\\\\cos\\\\theta + i\\\\sin\\\\theta), \\\\qquad |z| = \\\\sqrt{x^2+y^2}$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: 'e^{i\\\\theta} = \\\\cos\\\\theta + i\\\\sin\\\\theta, \\\\qquad z = |z|\\\\,e^{i\\\\theta} \\\\text{ (the polar form in exponential dress)}'",
     "result: '$e^{i\\\\theta} = \\\\cos\\\\theta + i\\\\sin\\\\theta, \\\\qquad z = |z|\\\\,e^{i\\\\theta} \\\\text{ (the polar form in exponential dress)}$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '(\\\\cos\\\\theta + i\\\\sin\\\\theta)^n = \\\\cos n\\\\theta + i\\\\sin n\\\\theta \\\\qquad \\\\text{for every } n \\\\in \\\\mathbb{Z}'",
     "result: '$(\\\\cos\\\\theta + i\\\\sin\\\\theta)^n = \\\\cos n\\\\theta + i\\\\sin n\\\\theta \\\\qquad \\\\text{for every } n \\\\in \\\\mathbb{Z}$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: 'z^n = 1 \\\\;\\\\Longleftrightarrow\\\\; z \\\\in \\\\{1, \\\\alpha, \\\\alpha^2, \\\\dots, \\\\alpha^{n-1}\\\\}, \\\\qquad \\\\alpha = \\\\cos\\\\tfrac{2\\\\pi}{n} + i\\\\sin\\\\tfrac{2\\\\pi}{n}'",
     "result: '$z^n = 1 \\\\;\\\\Longleftrightarrow\\\\; z \\\\in \\\\{1, \\\\alpha, \\\\alpha^2, \\\\dots, \\\\alpha^{n-1}\\\\}, \\\\qquad \\\\alpha = \\\\cos\\\\tfrac{2\\\\pi}{n} + i\\\\sin\\\\tfrac{2\\\\pi}{n}$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '1 + \\\\alpha + \\\\alpha^2 + \\\\dots + \\\\alpha^{n-1} = 0 \\\\qquad (n \\\\geq 2)'",
     "result: '$1 + \\\\alpha + \\\\alpha^2 + \\\\dots + \\\\alpha^{n-1} = 0 \\\\qquad (n \\\\geq 2)$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: 'z^3 = 1 \\\\;\\\\Longleftrightarrow\\\\; z \\\\in \\\\{1, \\\\omega, \\\\omega^2\\\\}, \\\\qquad \\\\omega = \\\\tfrac{-1+i\\\\sqrt{3}}{2}, \\\\quad \\\\bar\\\\omega = \\\\omega^2'",
     "result: '$z^3 = 1 \\\\;\\\\Longleftrightarrow\\\\; z \\\\in \\\\{1, \\\\omega, \\\\omega^2\\\\}, \\\\qquad \\\\omega = \\\\tfrac{-1+i\\\\sqrt{3}}{2}, \\\\quad \\\\bar\\\\omega = \\\\omega^2$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: 'a^3 + b^3 + c^3 - 3abc = (a+b+c)(a+b\\\\omega+c\\\\omega^2)(a+b\\\\omega^2+c\\\\omega) \\\\quad \\\\text{(zero when } a+b+c = 0\\\\text{)}'",
     "result: '$a^3 + b^3 + c^3 - 3abc = (a+b+c)(a+b\\\\omega+c\\\\omega^2)(a+b\\\\omega^2+c\\\\omega) \\\\quad \\\\text{(zero when } a+b+c = 0\\\\text{)}$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: 'z^n = w \\\\;\\\\Longleftrightarrow\\\\; z = r^{1/n}\\\\,\\\\mathrm{cis}\\\\,\\\\tfrac{\\\\theta + 2k\\\\pi}{n}, \\\\quad k = 0, \\\\dots, n-1'",
     "result: '$z^n = w \\\\;\\\\Longleftrightarrow\\\\; z = r^{1/n}\\\\,\\\\mathrm{cis}\\\\,\\\\tfrac{\\\\theta + 2k\\\\pi}{n}, \\\\quad k = 0, \\\\dots, n-1$'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "result: '\\\\text{equilateral} \\\\;\\\\Longleftrightarrow\\\\; z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1 \\\\;\\\\equiv\\\\; \\\\tfrac{1}{2}\\\\left[(z_1 - z_2)^2 + (z_2 - z_3)^2 + (z_3 - z_1)^2\\\\right] = 0'",
     "result: '$\\\\text{equilateral} \\\\;\\\\Longleftrightarrow\\\\; z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1 \\\\;\\\\equiv\\\\; \\\\tfrac{1}{2}\\\\left[(z_1 - z_2)^2 + (z_2 - z_3)^2 + (z_3 - z_1)^2\\\\right] = 0$'", 1),
    # ch-03 mixed prose/braced-math sites
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "on the circle |z| = r^{1/n} — the radical",
     "on the circle $|z| = r^{1/n}$ — the radical", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "sum 0, product (\\u22121)^{n\\u22121}, real seats",
     "sum 0, product $(-1)^{n-1}$, real seats", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "(sum 0, product (\\u22121)^(n\\u22121))",
     "(sum 0, product $(-1)^{n-1}$)", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "at equal spokes on |z| = |w|^{1/n} — the honest equation",
     "at equal spokes on $|z| = |w|^{1/n}$ — the honest equation", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "The multi-valued root: z^{1/n} is an n-door family",
     "The multi-valued root: $z^{1/n}$ is an n-door family", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "\\u221az is one of two doors and z^{1/n} one of n",
     "\\u221az is one of two doors and $z^{1/n}$ one of n", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "gave the form e^{i\\u03b8} and the identity e^{i\\u03c0} + 1 = 0",
     "gave the form $e^{i\\theta}$ and the identity $e^{i\\pi} + 1 = 0$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "the deep geometry of e^{i\\u03b8} — the full function family",
     "the deep geometry of $e^{i\\theta}$ — the full function family", 1),
    # ch-03 SVG text (plain): cube-root rewording
    ([f'{B}/mathematics/advanced-algebra/ch-03.ts'],
     "each seat cubed = −8i · radius 2 = (8)^{1/3} · one door",
     "each seat cubed = −8i · radius 2 = ∛8 · one door", 1),

    # ---------- advanced-algebra ch-04 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-04.ts'],
     "its geometric mean (4³·9²)^(1/5) ≈ 5.53",
     "its geometric mean $(4^3 \\cdot 9^2)^{1/5} \\approx 5.53$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-04.ts'],
     "M(0) = 12^(1/3) ≈ 2.289",
     "M(0) = $12^{1/3} \\approx 2.289$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-04.ts'],
     "the plain G = (4³ · 9²)^(1/5) ≈ 5.53",
     "the plain G = ⁵√(4³ · 9²) ≈ 5.53", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-04.ts'],
     "'G = 6^(1/3)'",
     "'G = ∛6'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-04.ts'],
     "'Q = (14/3)^(1/2)'",
     "'Q = √(14/3)'", 1),

    # ---------- advanced-algebra ch-06 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-06.ts'],
     "truncate the string to (1 − p^{bound+1})/(1 − p)",
     "truncate the string to $\\left(1 - p^{\\mathrm{bound}+1}\\right)/(1 - p)$", 1),

    # ---------- advanced-algebra ch-07 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "the general term T_{r+1} = nCr a^{n−r} b^r",
     "the general term $T_{r+1} = nCr\\, a^{n-r} b^{r}$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "the seats of (1 − x)^{−1/2} are",
     "the seats of $(1 - x)^{-1/2}$ are", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "the general term n!/(p!q!r!) a^p b^q c^r",
     "the general term $n!/(p!q!r!)\\ a^p b^q c^r$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "the price n!/(p!q!r!) standing at the seat a^p b^q c^r",
     "the price $n!/(p!q!r!)$ standing at the seat $a^p b^q c^r$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "the coefficient of a^p b^q c^r in the expansion of (a+b+c)^n is exactly n!/(p!q!r!)",
     "the coefficient of $a^p b^q c^r$ in the expansion of $(a+b+c)^n$ is exactly $n!/(p!q!r!)$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "and (−1)^(n/2) · C(n, n/2) when n is even",
     "and $(-1)^{n/2} \\cdot C(n, n/2)$ when n is even", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "(−1)^(n/2)·C(n, n/2) (n even)",
     "$(-1)^{n/2} \\cdot C(n, n/2)$ (n even)", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-07.ts'],
     "Σ_{k=0}^{r} C(m,k) · C(n, r−k) = C(m+n, r).",
     "$\\sum_{k=0}^{r} C(m,k) \\cdot C(n, r-k) = C(m+n, r)$.", 1),

    # ---------- advanced-algebra ch-08 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-08.ts'],
     "roots of unity e^{2πik/5}, k = 1..4",
     "roots of unity $e^{2\\pi i k/5}$, k = 1..4", 1),

    # ---------- advanced-algebra ch-09 ----------
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "two brackets pin 2^√2 — each rung magnifies",
     "two brackets pin 2 to the power √2 — each rung magnifies", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "two nested bands pin 2^√2",
     "two nested bands pin 2 to the power √2", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "'one-one machine · 2^√2 = 2.6651'",
     "'one-one machine · the √2 power of 2 = 2.6651'", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "irrational (3^p = 10^q contradicts",
     "irrational ($3^p = 10^q$ contradicts", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "2^{log₃ 5} = 5^{log₃ 2} ≈ 2.7606",
     "$2^{\\log_3 5} = 5^{\\log_3 2} \\approx 2.7606$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "∏_{k=2}^{n} log_k(k+1) = log₂(n+1); at n = 9",
     "$\\prod_{k=2}^{n} \\log_k(k+1) = \\log_2(n+1)$; at n = 9", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "x = 3^(5/3) ≈ 6.2403",
     "$x = 3^{5/3} \\approx 6.2403$", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "e^{0.2} = 1.2214 (engine)",
     "$e^{0.2} = 1.2214$ (engine)", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     ">10^(log n) = n<",
     ">antilog(log n) = n<", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "engine: 10^3.3296 = 2135.9939 → 2136; 10^0.3296 = 2.1359939 → 2.136",
     "engine: antilog 3.3296 = 2135.9939 → 2136; antilog 0.3296 = 2.1359939 → 2.136", 1),
    ([f'{B}/mathematics/advanced-algebra/ch-09.ts'],
     "engine: 10^0.3296 = 2.1359939",
     "engine: antilog 0.3296 = 2.1359939", 1),

    # ---------- arithmetic / elementary / foundation / geometry ----------
    ([f'{B}/mathematics/arithmetic-number-systems/ch-08.ts'],
     "1 + 3 + 5 + \\\\cdots + (2n - 1) = n^2 — the odd numbers",
     "$1 + 3 + 5 + \\\\cdots + (2n - 1) = n^2$ — the odd numbers", 1),
    ([f'{B}/mathematics/arithmetic-number-systems/ch-05.ts'],
     "2¹⁰⁰ = 2^(12·8+4) ≡ 2⁴ ≡ 3 (mod 13)",
     "$2^{100} = 2^{12\\cdot 8+4} \\equiv 2^{4} \\equiv 3 \\pmod{13}$", 1),
    ([f'{B}/mathematics/elementary-algebra/ch-03.ts'],
     "√x = x^½ — exponent ½ is not an integer",
     "√x = $x^{1/2}$ — exponent ½ is not an integer", 1),
    ([f'{B}/mathematics/elementary-algebra/ch-12.ts'],
     "r = (c/a)^(1/(k+1)) — the common ratio",
     "$r = (c/a)^{1/(k+1)}$ — the common ratio", 1),
    ([f'{B}/mathematics/foundation-mathematics/ch-03.ts'],
     "n = p₁^a₁ × p₂^a₂ × … × pₖ^aₖ",
     "$n = p_1^{a_1} \\times p_2^{a_2} \\times \\cdots \\times p_k^{a_k}$", 2),
    ([f'{B}/mathematics/foundation-mathematics/ch-05.ts'],
     "measured the debt in 10^H-ths: 2^m·5^n divides 10^H exactly",
     "measured the debt in $10^H$-ths: $2^m \\cdot 5^n$ divides $10^H$ exactly", 1),
    ([f'{B}/mathematics/foundation-mathematics/ch-08.ts'],
     "result: '\\\\angle A + \\\\angle B + \\\\angle C = 180^\\\\circ'",
     "result: '$\\\\angle A + \\\\angle B + \\\\angle C = 180^{\\\\circ}$'", 1),
    ([f'{B}/mathematics/geometry/ch-08.ts', f'{R}/geo-ch08-wip/part-geo801.ts'],
     "11 is not of the form 2^(2^m) + 1",
     "11 is not of the form $2^{2^m} + 1$", 2),
    ([f'{B}/mathematics/geometry/ch-10.ts', f'{R}/geo-ch10-wip/part-geo103.ts'],
     "it wants (1/2)^(1/3) of the height",
     "it wants $(1/2)^{1/3}$ of the height", 2),

    # ---------- plain-rendered book descriptions (reword; no $..$ there) ----------
    ([f'{B}/computer-science/cryptography/book.ts'],
     "the 2^(n/2) surprise",
     "the square-root surprise", 1),
    ([f'{B}/mathematics/differential-calculus/book.ts'],
     "the 1^∞ form",
     "the 1-to-the-∞ form", 1),
    ([f'{B}/mathematics/mathematical-methods-for-engineering/book.ts'],
     "derived from e^{i\\u03c9t})",
     "derived from exp(i\\u03c9t))", 1),
]

HELPER = "  const supDigits = (v: number | string): string => String(v).replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])\n"

# code edits: (file, anchor, helper_before_anchor, old, new)
CODE_FIXES = [
    (f'{B}/computer-science/computer-fundamentals/ch-01.ts',
     "  const barW = 44, gap = 12, startX = 58, base = 252, unit = 9.5",
     False,  # helper AFTER this anchor (unique to mooreStaircaseSvg)
     ">2^${k}</text>",
     ">2${supDigits(k)}</text>"),
    (f'{B}/computer-science/computer-fundamentals/ch-03.ts',
     "  const milestones = [0, 4, 8, 12, 16, 20]",
     True,
     "`2^${n}`)",
     "`2${supDigits(n)}`)"),
    (f'{R}/cf-ch03-wip/part-cf31.ts',
     "  const milestones = [0, 4, 8, 12, 16, 20]",
     True,
     "`2^${n}`)",
     "`2${supDigits(n)}`)"),
    (f'{B}/computer-science/computer-fundamentals/ch-08.ts',
     "  /* the log axis */",
     False,  # helper AFTER this anchor
     "`10^${L} s`",
     "`10${supDigits(L)} s`"),
    (f'{R}/cf-ch08-wip/part-cf8R.ts',
     "  /* the log axis */",
     False,
     "`10^${L} s`",
     "`10${supDigits(L)} s`"),
]


def main():
    apply = '--apply' in sys.argv
    ok = True
    for (files, old, new, min_hits) in FIXES:
        total = 0
        for f in files:
            try:
                src = open('/home/z/my-project/' + f, encoding='utf-8').read()
            except FileNotFoundError:
                print(f'  !! missing file {f}')
                ok = False
                continue
            n = src.count(old)
            if n:
                total += n
                print(f'  {f}: {n}x  {old[:70]!r}')
                if apply:
                    open('/home/z/my-project/' + f, 'w', encoding='utf-8').write(src.replace(old, new))
        if total < min_hits:
            print(f'  !! FAIL expected>={min_hits} got {total}: {old[:80]!r}')
            ok = False

    for (f, anchor, before, old, new) in CODE_FIXES:
        path = '/home/z/my-project/' + f
        src = open(path, encoding='utf-8').read()
        n = src.count(old)
        a = src.count(anchor)
        h = src.count('supDigits')
        print(f'  {f}: label {n}x, anchor {a}x, helper {h}x')
        if n != 1 or a < 1 or h != 0:
            print(f'  !! FAIL code-edit preconditions for {f}')
            ok = False
            continue
        if apply:
            if before:
                src = src.replace(anchor, HELPER + anchor, 1)
            else:
                src = src.replace(anchor, anchor + '\n' + HELPER.rstrip('\n'), 1)
            src = src.replace(old, new, 1)
            open(path, 'w', encoding='utf-8').write(src)

    print('RESULT:', 'OK' if ok else 'FAILED — fix the misses before applying')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
