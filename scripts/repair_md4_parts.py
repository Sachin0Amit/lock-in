#!/usr/bin/env python3
"""repair_md4_parts.py — ENG RUN 58 mechanical repair of the RUN 57 seating-splice
corruption in docs/research/md-ch04-wip/part-md401..404.ts.

Corruption class (RUN 57 characterized): the seating splice helper ate characters
in the parts' exercise regions —
  (a) eaten '[md' openers in the solution-figure fields:
        figures: [mdXX1()] -> figures: dXX1()]        (bracketed form broken)
      plus 'mmdXX1()' variants and clean-but-string-array forms.
  (b) eaten closers just before the quiz block (the exercises 'sets' array left
      unclosed so '{ kind: quiz' misparses).
  (c) double-escaped unicode escapes ('\\\\u2019' literal text) in spliced regions.

Repair: every solution-figure field is restored to the TYPE-CORRECT object form
  figures: [{ caption: '<honest caption>', svg: mdXX1() }]
(SolutionFigure[] per src/data/library/types.ts — the ch-03 shipped pattern), with
captions written from the intact figure-function bodies. The quiz-closers check
inserts the missing '    ] },' sets-closer when the exercises block fails to close
before the quiz block. All repairs are IDEMPOTENT: running twice changes nothing.

Run:  cd /home/z/my-project/lock-in && python3 scripts/repair_md4_parts.py
"""

import re

WIP = "/home/z/my-project/lock-in/docs/research/md-ch04-wip"

CAPTIONS = {
    "mdMS1": ("the read drawn: the unpreloaded swing 0 to 189.798339 MPa against the "
              "narrow preloaded band 37.959668 around the raised mean 487.959668 — same P, "
              "the amplitude divides by 1/C exactly"),
    "mdMS2": ("the checkout drawn: the clamp line falling gently for the steel joint "
              "(C = 0.2) and steeply for the gasketed one — series compliance collapses k_m, "
              "breaks C toward 1 and walks the separation cliff left"),
    "mdNS1": ("the read drawn: one shear plane on the lap against two on the butt — the bar "
              "doubles with the planes (18,095.573685 to 36,191.147369 N), eta 0.269279 to "
              "0.538559, EXACTLY 2x"),
    "mdNS2": ("the checkout drawn: the same census re-ranked — on the lap shear governs "
              "(0.269279), on the butt bearing governs (0.428571); strengthen one mode and "
              "another speaks"),
    "mdOS1": ("the read drawn: the transverse pair priced across the bead — "
              "2*5.656*100*120 = 135,744 N EXACT; the pull tears across the bead, so the "
              "tension allowable governs the transverse fillet"),
    "mdOS2": ("the checkout drawn: the length walk from demand to millimetres — "
              "96,000/542.976 = 176.803395 mm total, 88.401697 per side, laid at 90 so the "
              "rounded pair carries 97,758.72 N above demand"),
    "mdPS1": ("the read drawn: direct shear and torsion composed at the far corner — "
              "tau-direct 23.573786 and tau-torsion 74.642089 compose to tau_max 78.276209 "
              "N/mm2, n = 1.226426, safe but thin"),
    "mdPS2": ("the checkout drawn: the two honest trades — the size walk h 6 to 10 lifts the "
              "margin 1.226426 to 2.044044, and the load walk prices P_max 29,434.230747 N"),
}


def field(name: str) -> str:
    cap = CAPTIONS["md" + name] if not name.startswith("md") else CAPTIONS[name]
    fn = name if name.startswith("md") else "md" + name
    return "figures: [{ caption: '" + cap + "', svg: " + fn + "() }]"


def repair_figures(src: str):
    """(a) restore every solution-figure field to the object form. Idempotent."""
    count = 0

    # corrupted bare form: figures: dMS1()]   /   figures: mmdMS1()]
    pat = re.compile(r"figures: (?:m?m)?d([A-Z]{1,3}[0-9]?)\(\)\]")
    count += len(pat.findall(src))
    src = pat.sub(lambda m: field(m.group(1)), src)

    # clean-but-string-array form: figures: [mdMS1()]
    pat2 = re.compile(r"figures: \[md([A-Z]{1,3}[0-9]?)\(\)\]")
    count += len(pat2.findall(src))
    src = pat2.sub(lambda m: field(m.group(1)), src)

    return src, count


def repair_quiz_closer(src: str):
    """(b) ensure the exercises block closes ('    ] },') before each quiz block."""
    count = 0
    lines = src.split("\n")
    out = []
    for i, ln in enumerate(lines):
        if ln.lstrip().startswith("{ kind: 'quiz'") and ln.startswith("    "):
            # scan back over blank lines to the last non-empty line
            j = len(out) - 1
            while j >= 0 and out[j].strip() == "":
                j -= 1
            if j >= 0 and out[j].strip() != "] },":
                # the exercises sets-array closer is missing -> insert it
                out.append("    ] },")
                count += 1
        out.append(ln)
    return "\n".join(out), count


def repair_double_escape(src: str):
    """(c) collapse double-escaped unicode escapes inside string literals."""
    n = src.count("\\\\u")
    src = src.replace("\\\\u", "\\u")
    return src, n


def repair_caption_primes(src: str):
    """(d) fix the interim repair's own un-escaped primes inside mdPS1's caption
    (idempotent: no-op once the safe text is in place)."""
    n = src.count("tau' 23.573786 and tau'' 74.642089")
    src = src.replace("tau' 23.573786 and tau'' 74.642089",
                      "tau-direct 23.573786 and tau-torsion 74.642089")
    return src, n


def repair_early_set_closer(src: str):
    """(e) delete the EARLY L4 set-closer that orphans the third question.

    The RUN 57 splice misplaced the L4 sets closer: it sits right after the
    second question's answer line, so the third question lands OUTSIDE the
    set (in the sets array), the exercises object never closes, and the quiz
    block misparses ('Expected identifier but found quiz'). The orphan shape
    is unambiguous: an answer line, then '      ] },', then an IN-SET-indented
    '        { q:' line. Legitimate boundaries are always followed by
    '{ level: ...'. Idempotent: the pattern vanishes once repaired."""
    pat = re.compile(r"(\n          \], answer: [^\n]*\n)      \] \},\n(        \{ q: )")
    hits = pat.findall(src)
    src = pat.sub(r"\1\2", src)
    return src, len(hits)


def main():
    for seat in ["part-md401", "part-md402", "part-md403", "part-md404"]:
        path = f"{WIP}/{seat}.ts"
        src = open(path, encoding="utf-8").read()
        src, n_fig = repair_figures(src)
        src, n_close = repair_quiz_closer(src)
        src, n_esc = repair_double_escape(src)
        src, n_cap = repair_caption_primes(src)
        src, n_orphan = repair_early_set_closer(src)
        open(path, "w", encoding="utf-8").write(src)
        print(f"{seat}: figures repaired {n_fig}, quiz closers inserted {n_close}, "
              f"double-escapes collapsed {n_esc}, caption primes fixed {n_cap}, "
              f"early set-closers deleted {n_orphan}")


if __name__ == "__main__":
    main()
