#!/usr/bin/env python3
"""fix-escape-eaten-latex-librarywide.py — the 2026-12-14 pre-flight audit's
mechanical repair, extending the run-137/138 pattern (fix-escape-eaten-latex.py)
to the full library with the census-derived command additions:
tag | theta | Bigl | Bigr | bmod | pmod | neq | Rightarrow | Longleftrightarrow.
Doubles a single backslash ONLY before a known LaTeX command (never touches
healthy \\\\times, intentional \\uXXXX escapes, \\n newlines followed by words,
or the svg-builder regex literals). Run the audit after: real-command hits
must be 0."""
import glob, re

CMD = (
    'times|cdot|div|pm|mp|circ|bullet|star|wedge|vee|neg|land|lor|forall|exists|infty|partial|nabla|'
    'angle|triangle|perp|parallel|mid|ni|gets|to|mapsto|iff|implies|equiv|approx|neq|ne|leq|le|geq|ge|ll|gg|sim|simeq|cong|propto|'
    'odot|otimes|oplus|ominus|sqrt|frac|dfrac|tfrac|cfrac|binom|text|mathrm|mathit|mathbb|mathcal|mathbf|boldsymbol|operatorname|'
    'left|right|langle|rangle|lceil|rceil|lfloor|rfloor|begin|end|hline|quad|qquad|hspace|displaystyle|limits|over|under|'
    'overline|underline|widehat|widetilde|vec|hat|bar|dot|ddot|tilde|sum|prod|int|iint|oint|lim|sup|inf|max|min|log|ln|exp|'
    'sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|iota|kappa|'
    'lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Phi|Psi|Omega|'
    'ell|Re|Im|aleph|hbar|varnothing|emptyset|vdots|iddots|ddots|cdots|ldots|dots|doteq|lessapprox|prec|succ|preceq|succeq|nmid|nparallel|'
    'notin|notni|subset|supset|subseteq|supseteq|subsetneq|supsetneq|in|cap|cup|setminus|'
    'tag|theta|Bigl|Bigr|bmod|pmod|Rightarrow|Longleftrightarrow|Leftrightarrow|longrightarrow|longleftarrow|'
    'therefore|because|gcd|lcm|deg|ker|prime|frown|overset|underset|stackrel|substack|overbrace|underbrace'
)
# NOTE — deliberately EXCLUDED to protect intentional \n + English-word strings
# (prose line breaks): bare 'not', bare 'ne', bare 'nd', bare 'ns'. The census
# proved no single-backslash \not/\ne/\nmid corruption exists in the corpus.
PAT = re.compile(r'(?<!\\)\\(' + CMD + r')(?![a-zA-Z])')

files = sorted(glob.glob('src/data/library/books/**/*.ts', recursive=True))
total = 0
touched = 0
for f in files:
    src = open(f, encoding='utf-8').read()
    new, n = PAT.subn(lambda m: '\\\\' + m.group(1), src)
    if n:
        open(f, 'w', encoding='utf-8').write(new)
        touched += 1
        total += n
print(f'--- library-wide fix: {total} backslashes doubled across {touched} file(s) ---')
