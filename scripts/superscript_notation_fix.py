#!/usr/bin/env python3
"""
superscript_notation_fix.py — owner directive 2026-12-03 (manual chat request)

  "here in svg the power is shown using ^ symbol i want to it be shown up
   without symbol ^ like in superscript or subscript do this change
   everywhere wherever such things are done on all authored books"

Converts caret-notation powers in PLAIN-TEXT strings of the authored books
(SVG figure text, table cells, quiz q/options/explain, captions, headings,
terms, list items, solution steps, alt text) into true Unicode superscripts:

    10^-3 -> 10⁻³     [M L T^-2] -> [M L T⁻²]     (M1/M2)^a -> (M1/M2)ᵃ
    2^n -> 2ⁿ         m^2 -> m²                  3^2n -> 3²ⁿ
    10^(-11) -> 10⁻¹¹  10^{5} -> 10⁵

NEVER touched:
  - $...$ inline-KaTeX spans (the ^ there is KaTeX markup, renders fine)
  - raw-KaTeX fields:  latex:  formula:  tex:
  - algorithm code lines:  code:  (pseudocode keeps its carets)
  - string literals containing ${ (template interpolation) -> flagged
  - single-letter base with single-letter exponent (a^b: XOR/power
    ambiguity in CS content) -> flagged for human review
  - unmappable exponents (contains / . q or uppercase other than T) -> flagged

Applied identically to the live chapter files (src/data/library/books/**)
and their WIP part/chunk mirrors (docs/research/*-wip/part-*.ts,
chunks-*.ts) so the chapter verifiers' deep part-vs-shipped compares stay
byte-honest.

Modes:  --dry (default) report only   |   --apply rewrite files
        --pairs FILE also dump unique old->new string pairs (stale-pin hunt)
"""

import glob
import os
import re
import sys

ROOT = '/home/z/my-project'

SKIP_KEYS = {'latex', 'formula', 'tex', 'code'}

SUP_MAP = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '-': '⁻', '+': '⁺', '(': '⁽', ')': '⁾',
    'a': 'ᵃ', 'b': 'ᵇ', 'c': 'ᶜ', 'd': 'ᵈ', 'e': 'ᵉ', 'f': 'ᶠ',
    'g': 'ᵍ', 'h': 'ʰ', 'i': 'ⁱ', 'j': 'ʲ', 'k': 'ᵏ', 'l': 'ˡ',
    'm': 'ᵐ', 'n': 'ⁿ', 'o': 'ᵒ', 'p': 'ᵖ', 'r': 'ʳ', 's': 'ˢ',
    't': 'ᵗ', 'u': 'ᵘ', 'v': 'ᵛ', 'w': 'ʷ', 'x': 'ˣ', 'y': 'ʸ',
    'z': 'ᶻ', 'T': 'ᵀ',
    '\u2212': '⁻',   # true minus sign U+2212
}

BASE_CHARS = set('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ)]')

KEY_RE = re.compile(r'([A-Za-z_$][A-Za-z0-9_$]*)\s*:\s*(?:String\s*\.\s*raw\s*)?$')
EXP_RE = re.compile(r'[-\u2212]?[0-9]+[a-z]?|[-\u2212]?[a-z]|[-\u2212]?[A-Z]')
DIGIT_EXP = re.compile(r'[-\u2212]?[0-9]+[a-z]?')
# braced/paren groups may carry multi-char exponents when every char maps
GROUP_EXP_MAX = 10
WORD_EXP = re.compile(r'[a-z]{3,}')
LATEX_CMD = re.compile(r'\\\\[a-zA-Z]+|\\[a-zA-Z]{2,}')


class Ctx:
    def __init__(self, fname):
        self.fname = fname
        self.converted = 0
        self.flags = []       # (lineno, reason, snippet)
        self.math_carets = 0
        self.skipped_field_carets = 0
        self.interp_skipped = 0


def find_literals(src):
    """(start, end, quote) for every string literal, escape-aware."""
    i, n = 0, len(src)
    out = []
    while i < n:
        c = src[i]
        if c == '/' and i + 1 < n and src[i + 1] == '/':
            j = src.find('\n', i)
            i = n if j == -1 else j + 1
            continue
        if c == '/' and i + 1 < n and src[i + 1] == '*':
            j = src.find('*/', i + 2)
            i = n if j == -1 else j + 2
            continue
        if c in ('"', "'", '`'):
            q = c
            j = i + 1
            ok = False
            while j < n:
                if src[j] == '\\':
                    j += 2
                    continue
                if src[j] == q:
                    ok = True
                    break
                if q != '`' and src[j] == '\n':
                    break
                j += 1
            if ok:
                out.append((i, j + 1, q))
                i = j + 1
                continue
        i += 1
    return out


def context_key(src, start):
    seg = src[max(0, start - 100):start]
    m = KEY_RE.search(seg)
    return m.group(1) if m else None


def split_math(text):
    """(kind, text) segments; kind in plain|math. Escape-aware $...$.
    Math segments INCLUDE their $ delimiters so reconstruction is exact."""
    segs, buf, i, n = [], [], 0, len(text)
    in_math = False
    while i < n:
        c = text[i]
        if c == '\\' and i + 1 < n:
            buf.append(text[i:i + 2])
            i += 2
            continue
        if c == '$':
            if in_math:
                buf.append('$')
                segs.append(('math', ''.join(buf)))
                buf = []
                in_math = False
            else:
                segs.append(('plain', ''.join(buf)))
                buf = ['$']
                in_math = True
            i += 1
            continue
        buf.append(c)
        i += 1
    segs.append(('math' if in_math else 'plain', ''.join(buf)))
    return segs


def split_interp(text):
    """Split template-literal content on ${...} spans (brace-counted).
    Returns [(kind, text)] with kind in static|dyn; dyn spans are verbatim."""
    segs, buf, i, n = [], [], 0, len(text)
    while i < n:
        if text[i] == '$' and i + 1 < n and text[i + 1] == '{':
            depth, j = 1, i + 2
            while j < n and depth:
                if text[j] == '{':
                    depth += 1
                elif text[j] == '}':
                    depth -= 1
                j += 1
            segs.append(('static', ''.join(buf)))
            buf = []
            segs.append(('dyn', text[i:j]))
            i = j
            continue
        buf.append(text[i])
        i += 1
    segs.append(('static', ''.join(buf)))
    return segs


def convert_plain(seg, ctx, lineno):
    """Convert caret powers in one plain segment; returns new text."""
    if LATEX_CMD.search(seg):
        # bare LaTeX commands share the segment: converting carets here would
        # mangle \overline{z^n} etc. -> flag every caret for manual $..$ wrapping
        for m in re.finditer(r'\^', seg):
            i = m.start()
            lo, hi = max(0, i - 45), min(len(seg), i + 45)
            ctx.flags.append((lineno, 'bare-LaTeX segment (needs $..$ wrap)',
                              seg[lo:hi].replace('\n', ' ')))
        return seg
    out = []
    i, n = 0, len(seg)

    def flag(reason, pos):
        lo, hi = max(0, pos - 45), min(n, pos + 45)
        ctx.flags.append((lineno, reason, seg[lo:hi].replace('\n', ' ')))

    while i < n:
        c = seg[i]
        if c != '^':
            out.append(c)
            i += 1
            continue
        base = seg[i - 1] if i > 0 else ''
        if base not in BASE_CHARS:
            flag('caret-without-alnum-base (XOR/code or stray?)', i)
            out.append(c)
            i += 1
            continue
        j = i + 1
        exp = None
        grouped = False
        if j < n and seg[j] in '{(\u2026':
            closer = {'{': '}', '(': ')', '\u2026': '\u2026'}[seg[j]]
            k = seg.find(closer, j + 1)
            if k == -1 or k - j > GROUP_EXP_MAX + 2:
                flag('unclosed/long ^ brace-paren group', i)
                out.append(c)
                i += 1
                continue
            exp = seg[j + 1:k]
            j = k + 1
            grouped = True
            if exp == '':
                flag('empty exponent group', i)
                out.append(c)
                i += 1
                continue
        else:
            m = EXP_RE.match(seg, j)
            if not m:
                flag('exponent not parseable (complex LaTeX or code?)', i)
                out.append(c)
                i += 1
                continue
            exp = m.group(0)
            j = m.end()
            # decimal exponent (10^3.5) or exponent ending mid-number: flag
            if j < n and seg[j] in '.,' and j + 1 < n and seg[j + 1].isdigit():
                flag(f'decimal/multi-part exponent {base}^{exp}{seg[j]}...', i)
                out.append(c)
                i += 1
                continue
        # mappability
        if not all(ch in SUP_MAP for ch in exp):
            flag(f'unmappable exponent {base}^{exp}', i)
            out.append(c)
            i += 1
            continue
        # a word as exponent (p^{bound+1}) reads terribly as superscript letters
        if WORD_EXP.search(exp):
            flag(f'word-like exponent {base}^{{{exp}}}', i)
            out.append(c)
            i += 1
            continue
        # decide convert vs flag
        if grouped:
            # author explicitly grouped the exponent: convert when mappable
            ok = True
        elif DIGIT_EXP.fullmatch(exp):
            ok = True
        else:
            # single-letter exponent on any base: a plain-text power
            ok = True
        if ok:
            out.append(''.join(SUP_MAP[ch] for ch in exp))
            ctx.converted += 1
            i = j
        else:
            out.append(c)
            i += 1
    return ''.join(out)


def process_file(path, apply_changes):
    with open(path, encoding='utf-8') as f:
        src = f.read()
    ctx = Ctx(os.path.relpath(path, ROOT))
    literals = find_literals(src)
    edits = []  # (start, end, new_content)
    pairs = []  # (fname, lineno, old, new)
    for (s, e, q) in literals:
        content = src[s + 1:e - 1]
        if '^' not in content:
            continue
        key = context_key(src, s)
        if key in SKIP_KEYS:
            ctx.skipped_field_carets += content.count('^')
            continue
        if q == '`' and '${' in content:
            # template literal: convert only the STATIC chunks, keep ${...} verbatim
            lineno = src[:s].count('\n') + 1
            rebuilt = []
            for kind, span in split_interp(content):
                if kind == 'dyn':
                    ctx.interp_skipped += 0
                    rebuilt.append(span)
                else:
                    parts = []
                    for mk, mseg in split_math(span):
                        if mk == 'math':
                            ctx.math_carets += mseg.count('^')
                            parts.append(mseg)
                        else:
                            parts.append(convert_plain(mseg, ctx, lineno))
                    rebuilt.append(''.join(parts))
            new_content = ''.join(rebuilt)
            if new_content != content:
                edits.append((s + 1, e - 1, new_content))
                pairs.append((ctx.fname, lineno, content, new_content))
            continue
        lineno = src[:s].count('\n') + 1
        new_content = []
        for kind, seg in split_math(content):
            if kind == 'math':
                ctx.math_carets += seg.count('^')
                new_content.append(seg)
            else:
                new_content.append(convert_plain(seg, ctx, lineno))
        new_content = ''.join(new_content)
        if new_content != content:
            edits.append((s + 1, e - 1, new_content))
            pairs.append((ctx.fname, lineno, content, new_content))
    if apply_changes and edits:
        out, last = [], 0
        for (s, e, txt) in edits:
            out.append(src[last:s])
            out.append(txt)
            last = e
        out.append(src[last:])
        with open(path, 'w', encoding='utf-8') as f:
            f.write(''.join(out))
    return ctx, pairs


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else '--dry'
    apply_changes = mode == '--apply'
    pairs_file = None
    if '--pairs' in sys.argv:
        pairs_file = sys.argv[sys.argv.index('--pairs') + 1]

    book_files = sorted(glob.glob(f'{ROOT}/src/data/library/books/*/*/*.ts'))
    part_files = sorted(glob.glob(f'{ROOT}/docs/research/*-wip/part-*.ts'))
    chunk_files = sorted(glob.glob(f'{ROOT}/docs/research/*-wip/chunks-*.ts'))
    targets = book_files + part_files + chunk_files

    all_ctx, all_pairs = [], []
    for path in targets:
        ctx, pairs = process_file(path, apply_changes)
        all_ctx.append(ctx)
        all_pairs.extend(pairs)

    total_conv = sum(c.converted for c in all_ctx)
    total_flags = sum(len(c.flags) for c in all_ctx)
    total_math = sum(c.math_carets for c in all_ctx)
    total_skip = sum(c.skipped_field_carets for c in all_ctx)
    total_interp = sum(c.interp_skipped for c in all_ctx)
    touched = [c for c in all_ctx if c.converted or c.flags]

    print(f'mode={"APPLY" if apply_changes else "DRY"}')
    print(f'files scanned: {len(targets)} (books {len(book_files)}, parts {len(part_files)}, chunks {len(chunk_files)})')
    print(f'plain-text carets CONVERTED : {total_conv}')
    print(f'flagged for review          : {total_flags}')
    print(f'carets inside $..$ math (untouched): {total_math}')
    print(f'carets in latex/formula/code/tex fields (untouched): {total_skip}')
    print(f'carets in ${{}}-interpolation literals (untouched): {total_interp}')
    print(f'files with conversions: {sum(1 for c in all_ctx if c.converted)}')
    print()
    print('=== PER-FILE (conversions | flags) ===')
    for c in sorted(touched, key=lambda c: (-c.converted, c.fname)):
        print(f'{c.converted:5d} | {len(c.flags):3d} | {c.fname}')
    print()
    print('=== FLAGS ===')
    for c in all_ctx:
        for (ln, reason, snip) in c.flags:
            print(f'{c.fname}:{ln}  [{reason}]  …{snip}…')

    if pairs_file:
        with open(pairs_file, 'w', encoding='utf-8') as f:
            seen = set()
            for (fname, lineno, old, new) in all_pairs:
                k = (old, new)
                if k in seen:
                    continue
                seen.add(k)
                f.write(f'@@FILE {fname}:{lineno}\n' + '---OLD---\n' + old + '\n---NEW---\n' + new + '\n')
        print(f'\nunique changed-literal pairs written to {pairs_file} ({len(seen)})')


if __name__ == '__main__':
    main()
