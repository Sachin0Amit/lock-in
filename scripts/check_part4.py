#!/usr/bin/env python3
"""check_part4.py — quick orchestrator-side audit of one fphys-ch04 part file:
word count (countLessonWords proxy), $ pairing outside SVG helpers, caret law,
TeX single-backslash scan, 'Figure N —' prefixes, leak strings, quiz key check
against the SPEC_CORE keys, figure/raster/exercise census. THROWAWAY-quality but
honest: reads the file as text, parses the export shape."""
import re, sys

path = sys.argv[1]
key = [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else None
src = open(path).read()

# strip template literals (SVG helpers carry no $ law) for the $ census:
# find ${...} interpolations first and blank them
interp = re.findall(r'\$\{[^}]*\}', src)
no_interp = re.sub(r'\$\{[^}]*\}', '', src)
dollars = no_interp.count('$')
issues = []
if dollars % 2 != 0:
    issues.append(f"ODD $ count ({dollars}) — a math span is unclosed")

# caret law: ^ must not appear outside $...$ (approximation: strip $...$ spans)
def strip_spans(s):
    return re.sub(r'\$[^$]*\$', '', s)
plain = strip_spans(no_interp)
carets = plain.count('^')
if carets:
    issues.append(f"{carets} carets outside math spans")

# TeX single-backslash scan: common commands not doubled (exclude \\)
bad_tex = re.findall(r"(?<!\\)\\(?:frac|sqrt|times|log|ln|alpha|Delta|right|left|mathrm|approx|pm|div|quad|;)", no_interp)
if bad_tex:
    issues.append(f"{len(bad_tex)} single-backslash TeX commands: {bad_tex[:6]}")

# leak strings
LEAKS = ['Calculation of pH of Extremely Dilute', 'DI- and Polybasic Acids and DI- and Polyacidic Bases',
         'Change in pH of an Acidic Buffer', 'Calculation of Degree of Hydrolysis',
         'Titration Curves Reveal the pKa of Weak Acids']
for lk in LEAKS:
    if lk in src:
        issues.append(f"LEAK string present: {lk[:40]}")

# 'Figure N —' prefixes in captions
fig_pref = re.findall(r"caption: 'Figure \d", src)
if fig_pref:
    issues.append(f"'Figure N —' caption prefixes: {len(fig_pref)}")

# export name
m = re.search(r'export const (lessonFphys[A-Z0-9]+): Lesson', src)
exp = m.group(1) if m else None

# word count proxy on prose strings (para text, headings, callouts, captions, quiz, solutions)
texts = re.findall(r"text: '((?:[^'\\]|\\.)*)'", src) + re.findall(r"text: \"((?:[^\"\\]|\\.)*)\"", src)
texts += re.findall(r"caption: '((?:[^'\\]|\\.)*)'", src)
texts += re.findall(r"alt: '((?:[^'\\]|\\.)*)'", src)
texts += re.findall(r"q: '((?:[^'\\]|\\.)*)'", src)
texts += re.findall(r"explain: '((?:[^'\\]|\\.)*)'", src)
texts += re.findall(r"answer: '((?:[^'\\]|\\.)*)'", src)
texts += re.findall(r"title: '((?:[^'\\]|\\.)*)'", src)
sol_words = 0
def clean(s):
    s = re.sub(r'\$[^$]*\$', ' M ', s)
    return s
total = 0
for t in texts:
    total += len(clean(t).split())
# solution arrays (multi-line single-quoted strings)
sol_strs = re.findall(r"solution: \[(.*?)\]\s*,\s*\n\s*(?:answer|figures)", src, re.S)
for s in sol_strs:
    sol_words += len(clean(s).split())
# steps arrays of examples
steps_strs = re.findall(r"steps: \[(.*?)\]\s*\}", src, re.S)
for s in steps_strs:
    total += len(clean(s).split())
# option arrays
opt_strs = re.findall(r"options: \[(.*?)\]", src, re.S)
for s in opt_strs:
    total += len(clean(s).split())
# solution arrays not caught above (general)
for s in re.findall(r"solution: \[(.*?)\]", src, re.S):
    sol_words2 = len(clean(s).split())

# rough count: sum texts + options + steps + solutions
sol_total = 0
for m2 in re.finditer(r"solution: \[((?:.|\n)*?)\]\s*,\n\s*(?:answer|figures)", src):
    sol_total += len(clean(m2.group(1)).split())
approx_total = total + sol_total
print(f"export: {exp}")
print(f"$ census (outside interpolations): {dollars} ({'OK even' if dollars%2==0 else 'ODD — FIX'})")
print(f"interpolations (template ${{}}): {len(interp)}")
print(f"carets outside math: {carets}")
print(f"bad TeX: {len(bad_tex)}")
print(f"word proxy (text strings): {total} + solution arrays: {sol_total} = {approx_total}")
n_fig = len(re.findall(r"kind: 'figure'", src))
n_img = len(re.findall(r"kind: 'image'", src))
n_solfig = len(re.findall(r"figures: \[\{", src))
n_quiz = len(re.findall(r"kind: 'quiz'", src))
n_ex = len(re.findall(r"kind: 'exercises'", src))
answers = re.findall(r"answer: (\d),\n", src)
print(f"figures: {n_fig}  images: {n_img}  solution-figure groups: {n_solfig}  quiz: {n_quiz}  exercises: {n_ex}")
print(f"quiz answer indices: {answers}")
if key and [int(a) for a in answers] != key:
    issues.append(f"QUIZ KEY MISMATCH: got {answers}, want {key}")
for i in issues:
    print("ISSUE:", i)
if not issues:
    print("QUICK AUDIT CLEAN")
