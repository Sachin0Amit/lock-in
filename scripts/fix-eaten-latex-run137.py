#!/usr/bin/env python3
"""fix-eaten-latex-run137.py — RUN 137 debt-first rider (Task 6-a).

Targeted repair of the escape-eaten LaTeX disease reported by
audit-escape-eaten-latex.py: LaTeX written with a SINGLE backslash inside
JS/TS string literals. JS eats it (\t -> TAB, unknown escapes drop the
backslash), so KaTeX silently renders broken math. Fix convention (repo
standard): double the backslash in source — `\times` -> `\\times` — so the
runtime string carries `\times` for KaTeX.

Scope guard (RUN 137): ONLY these shelves are edited — computer-science/**,
engineering/**, humanities/** (plus languages/** and arts-music/** if the
audit ever flags them). mathematics/** is authoring-in-flight: its hits are
counted and reported, NEVER edited. docs/research/** is never read.

Mechanics (minimal + verifiable):
  * re-derive the audit's flagged (file, line) set on the allowed shelves;
  * on flagged lines ONLY, double every `(?<!\\)\\([a-zA-Z]{2,})` token,
    skipping \\uXXXX / \\xXX unicode escapes (incl. surrogate pairs like
    \\ud83d\\ude00 — real escapes, healthy, must survive);
  * lookbehind keeps healthy double backslashes (\\times) untouched, so no
    prose is reworded and nothing else changes.
"""
import glob
import re

CMD = (
    'times|cdot|div|pm|mp|circ|bullet|star|wedge|vee|neg|land|lor|forall|exists|infty|partial|nabla|'
    'angle|triangle|perp|parallel|mid|ni|gets|to|mapsto|iff|implies|equiv|approx|neq|ne|leq|le|geq|ge|ll|gg|sim|simeq|cong|propto|'
    'odot|otimes|oplus|ominus|sqrt|frac|dfrac|tfrac|cfrac|binom|text|mathrm|mathit|mathbb|mathcal|mathbf|boldsymbol|operatorname|'
    'left|right|langle|rangle|lceil|rceil|lfloor|rfloor|begin|end|hline|quad|qquad|hspace|displaystyle|limits|over|under|'
    'overline|underline|widehat|widetilde|vec|hat|bar|dot|ddot|tilde|sum|prod|int|iint|oint|lim|sup|inf|max|min|log|ln|exp|'
    'sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|iota|kappa|'
    'lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Phi|Psi|Omega|'
    'ell|Re|Im|aleph|hbar|varnothing|emptyset|vdots|iddots|ddots|cdots|ldots|dots|doteq|prec|succ|preceq|succeq|nmid|nparallel|'
    'notin|notni|subset|supset|subseteq|supseteq|subsetneq|supsetneq|in|cap|cup|setminus'
)

BASE = 'src/data/library/books/'
ALLOWED_SHELVES = ('computer-science', 'engineering', 'humanities', 'languages', 'arts-music')

# audit-escape-eaten-latex.py's detection: single backslash + 2+ letters
TOKEN = re.compile(r'(?<!\\)\\([a-zA-Z]{2,})')
# the audit's LaTeX-intent command list
AUDIT_CMD = re.compile(r'^\\(' + CMD + r')$')
# unicode escapes that must never be doubled: \uXXXX (incl. \ud83d pairs), \xXX
UNI = re.compile(r'\\u[0-9a-fA-F]{4}|\\x[0-9a-fA-F]{2}')


def fix_line(line: str):
    """Double single-backslash LaTeX tokens on this line; skip \\u/\\x escapes."""
    out, pos, n = [], 0, 0
    for m in TOKEN.finditer(line):
        if UNI.match(line, m.start()):
            continue
        out.append(line[pos:m.start()])
        out.append('\\\\' + m.group(1))
        pos = m.end()
        n += 1
    out.append(line[pos:])
    return ''.join(out), n


def main():
    fixed, total, math_hits = {}, 0, {}
    for f in sorted(glob.glob(BASE + '**/*.ts', recursive=True)):
        shelf = f[len(BASE):].split('/')[0]
        src = open(f, encoding='utf-8').read()
        lines = src.split('\n')

        # audit pass (identical logic to audit-escape-eaten-latex.py, plus the
        # \uXXXX/\xXX skip) -> flagged line numbers
        flagged = set()
        for m in TOKEN.finditer(src):
            if UNI.match(src, m.start()):
                continue
            if AUDIT_CMD.match('\\' + m.group(1)):
                flagged.add(src.count('\n', 0, m.start()) + 1)

        if shelf == 'mathematics':
            math_hits[f] = len(flagged)  # report only — NEVER edit
            continue
        if shelf not in ALLOWED_SHELVES or not flagged:
            continue

        changed = 0
        for ln in sorted(flagged):
            new, n = fix_line(lines[ln - 1])
            if n:
                lines[ln - 1] = new
                changed += n
        if changed:
            open(f, 'w', encoding='utf-8').write('\n'.join(lines))
            fixed[f] = changed
            total += changed
            print(f'{f}: {changed} replacements on {len(flagged)} flagged lines')

    print(f'--- run137 fixed: {total} backslashes doubled across {len(fixed)} file(s) ---')
    mh = sum(math_hits.values())
    if mh:
        print(f'--- mathematics hits reported (NOT fixed, authoring in flight): {mh} ---')
        for f, c in sorted(math_hits.items()):
            if c:
                print(f'    {f}: {c}')


if __name__ == '__main__':
    main()
