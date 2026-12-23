#!/usr/bin/env python3
"""CS RUN 72: fix the 4.4 formula fields — strip $ wrappers, prose into \\text{}.
House style (ch-03 + ch-04 items 1-16): formula fields are BARE LaTeX, no $ delimiters.
Applies identically to the wip part mirrors and the assembled ch-04.ts."""
import re, sys

FILES = [
    'docs/research/algo-ch04-wip/part-alg44-a.ts',
    'docs/research/algo-ch04-wip/part-alg44-b.ts',
    'docs/research/algo-ch04-wip/part-alg44-c.ts',
    'src/data/library/books/computer-science/algorithms/ch-04.ts',
]

# exact raw -> fixed mappings (raw text as it appears in the files, escapes literal)
FIX = {
    "$\\\\lfloor n/2 \\\\rfloor$ comparisons": "\\\\lfloor n/2 \\\\rfloor \\\\text{ comparisons}",
    "$\\\\lceil n/2 \\\\rceil - 1$ comparisons": "\\\\lceil n/2 \\\\rceil - 1 \\\\text{ comparisons}",
    "$\\\\lfloor n/2 \\\\rfloor - 1$ comparisons": "\\\\lfloor n/2 \\\\rfloor - 1 \\\\text{ comparisons}",
    "$3n/2 - 2$": "3n/2 - 2",
    "$3(n-1)/2$": "3(n-1)/2",
    "$\\\\lceil 3n/2 \\\\rceil - 2$": "\\\\lceil 3n/2 \\\\rceil - 2",
    "$n - 1$ comparisons": "n - 1 \\\\text{ comparisons}",
    "$\\\\lceil \\\\lg n \\\\rceil$ matches": "\\\\lceil \\\\lg n \\\\rceil \\\\text{ matches}",
    "$\\\\lceil \\\\lg n \\\\rceil - 1$ comparisons": "\\\\lceil \\\\lg n \\\\rceil - 1 \\\\text{ comparisons}",
    "$n + \\\\lceil \\\\lg n \\\\rceil - 2$": "n + \\\\lceil \\\\lg n \\\\rceil - 2",
    "the victims\\' lower bound": "\\\\text{the victims\\' lower bound}",
    "$E(n, t) = (n - 1) + \\\\frac{1}{n} \\\\big( \\\\sum_{r < t} E(n - r,\\\\, t - r) + \\\\sum_{r > t} E(r - 1,\\\\, t) \\\\big)$":
        "E(n, t) = (n - 1) + \\\\frac{1}{n} \\\\big( \\\\sum_{r < t} E(n - r,\\\\, t - r) + \\\\sum_{r > t} E(r - 1,\\\\, t) \\\\big)",
    "$E(1, t) = 0, \\\\;\\\\; E(2, 1) = E(2, 2) = 1$": "E(1, t) = 0, \\\\;\\\\; E(2, 1) = E(2, 2) = 1",
    "$E(3, 1) = 2 + \\\\frac{1}{3}(0 + E(1, 1) + E(2, 1)) = 2 + \\\\frac{1}{3} = \\\\frac{7}{3}$":
        "E(3, 1) = 2 + \\\\frac{1}{3}(0 + E(1, 1) + E(2, 1)) = 2 + \\\\frac{1}{3} = \\\\frac{7}{3}",
    "$E(3, 2) = 2 + \\\\frac{1}{3}(E(2, 1) + 0 + E(2, 2)) = 2 + \\\\frac{2}{3} = \\\\frac{8}{3}$":
        "E(3, 2) = 2 + \\\\frac{1}{3}(E(2, 1) + 0 + E(2, 2)) = 2 + \\\\frac{2}{3} = \\\\frac{8}{3}",
    "$E(3, 3) = \\\\frac{7}{3}$": "E(3, 3) = \\\\frac{7}{3}",
    "$E(3) = \\\\frac{1}{3} \\\\left( \\\\frac{7}{3} + \\\\frac{8}{3} + \\\\frac{7}{3} \\\\right) = \\\\frac{22}{9} \\\\approx 2.44$":
        "E(3) = \\\\frac{1}{3} \\\\left( \\\\frac{7}{3} + \\\\frac{8}{3} + \\\\frac{7}{3} \\\\right) = \\\\frac{22}{9} \\\\approx 2.44",
    "$\\\\lceil \\\\lg 5! \\\\rceil = \\\\lceil \\\\lg 120 \\\\rceil = 7$": "\\\\lceil \\\\lg 5! \\\\rceil = \\\\lceil \\\\lg 120 \\\\rceil = 7",
    "$7 \\\\lfloor n/5 \\\\rfloor = \\\\Theta(n)$": "7 \\\\lfloor n/5 \\\\rfloor = \\\\Theta(n)",
    "$g = \\\\lfloor n/5 \\\\rfloor$ medians": "g = \\\\lfloor n/5 \\\\rfloor \\\\text{ medians}",
    "$n - 3\\\\lfloor g/2 \\\\rfloor \\\\leq 7n/10$ (plus rounding)": "n - 3\\\\lfloor g/2 \\\\rfloor \\\\leq 7n/10 \\\\text{ (plus rounding)}",
}

total = 0
for f in FILES:
    src = open(f).read()
    n = 0
    for raw, fixed in FIX.items():
        if raw in src:
            src = src.replace(raw, fixed)
            n += src.count(fixed)  # not exact; count below instead
    # count actual replacements honestly
    n = 0
    tmp = open(f).read()
    for raw in FIX:
        n += tmp.count(raw)
    open(f, 'w').write(src)
    # recount remaining
    remaining = sum(open(f).read().count(raw) for raw in FIX)
    print(f"{f.split('/')[-1]}: fixed {n}, remaining-broken {remaining}")
    total += n
print(f"TOTAL fixed: {total}")
# final safety: no formula: ' starts with $
bad = 0
for f in FILES:
    for m in re.finditer(r"formula: '((?:[^'\\]|\\.)*)'", open(f).read()):
        if m.group(1).startswith('$'):
            print(f"STILL BROKEN in {f}: {m.group(1)[:80]}"); bad += 1
print(f"remaining $-wrapped formula fields: {bad}")
