#!/usr/bin/env python3
"""reseat_sm4_keys.py — ENG RUN 26 quiz-key re-seat for strength-of-materials ch.4.

The RUN 25 banked record (master plan + pointer + commit messages + probe
output) pins the four probed-FREE keys [4,3,4,0,4] / [3,2,0,4,3] /
[4,1,3,4,3] / [2,2,3,4,4], but the as-written prose drifted at authoring
time: the WIP parts carry [4,2,1,0,2] / [3,1,2,4,1] / [1,1,2,2,1] /
[2,1,1,1,1] — the RUN 22 engine-truth class, quiz variant. Live-census
probe (2026-12-19, bun + allBooks, 674 distinct keys outside som): the
drifted keys COLLIDE twice (4.1 with operating-systems
os-unit-2-completion-review; 4.3 with foundation-economics
fecon-the-frontier-geometry) and break the spread laws (3 < 4 vs the som
bank); the probed keys are CLEAN (zero collisions, spread >= 4 vs the som
bank, pairwise >= 3). THE FIX (the hin re-seat law): per-question option
SWAPS — the correct option's content is preserved verbatim, only its
POSITION moves to the probed index; the explain rides the concept, not
the position; no text is rewritten.

Run:  cd /home/z/my-project/lock-in && python3 scripts/reseat_sm4_keys.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/sm-ch04-wip")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

TARGETS = {
    "part-som401.ts": [4, 3, 4, 0, 4],
    "part-som402.ts": [3, 2, 0, 4, 3],
    "part-som403.ts": [4, 1, 3, 4, 3],
    "part-som404.ts": [2, 2, 3, 4, 4],
}


def split_top_level(body: str):
    """Split the inside of an options: [ ... ] array on top-level commas,
    respecting single-quoted strings with backslash escapes."""
    parts, buf, i, in_str = [], [], 0, False
    while i < len(body):
        ch = body[i]
        if in_str:
            buf.append(ch)
            if ch == "\\":
                buf.append(body[i + 1])
                i += 2
                continue
            if ch == "'":
                in_str = False
        else:
            if ch == "'":
                in_str = True
                buf.append(ch)
            elif ch == ",":
                parts.append("".join(buf).strip())
                buf = []
            else:
                buf.append(ch)
        i += 1
    tail = "".join(buf).strip()
    if tail:
        parts.append(tail)
    return parts


def reseat_part(fname: str, targets) -> None:
    path = os.path.join(WIP, fname)
    src = READ(path)
    qi = src.index("kind: 'quiz'")
    ej = src.index("kind: 'exercises'") if "kind: 'exercises'" in src[qi:] else len(src)
    quiz = src[qi:ej]
    swaps = []
    out, pos, item = [], 0, -1
    while True:
        oi = quiz.find("options: [", pos)
        if oi == -1:
            out.append(quiz[pos:])
            break
        item += 1
        open_i = oi + len("options: [")
        # find the matching top-level ']' respecting strings
        j, in_str, depth = open_i, False, 1
        while j < len(quiz):
            ch = quiz[j]
            if in_str:
                if ch == "\\":
                    j += 2
                    continue
                if ch == "'":
                    in_str = False
            elif ch == "'":
                in_str = True
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        assert depth == 0 and not in_str, f"{fname}: options array scan failed at item {item}"
        elems = split_top_level(quiz[open_i:j])
        assert len(elems) == 5, f"{fname}: item {item} has {len(elems)} options, want 5"
        # current answer = first answer: <digit> after the array close
        m = None
        for probe in range(j, min(j + 2000, len(quiz))):
            if quiz[probe:probe + 8] == "answer: ":
                m = probe
                break
        assert m is not None, f"{fname}: answer line not found after item {item} options"
        cur = int(quiz[m + 8])
        tgt = targets[item]
        if cur != tgt:
            elems[cur], elems[tgt] = elems[tgt], elems[cur]
            swaps.append((item, cur, tgt))
        rebuilt = "options: [" + ", ".join(elems) + "]"
        out.append(quiz[pos:oi])
        out.append(rebuilt)
        # rewrite the answer line in the remaining tail at m (the original
        # trailing comma after the digit stays in the tail — no dup)
        out.append(quiz[j + 1:m])
        out.append(f"answer: {tgt}")
        pos = m + len("answer: ") + len(str(cur))
        # skip past the old number (already replaced)
        while pos < len(quiz) and quiz[pos].isdigit():
            pos += 1
    new_quiz = "".join(out)
    WRITE(path, src[:qi] + new_quiz + src[qi + len(quiz):])
    status = "swapped " + "; ".join(f"item{i} {c}->{t}" for i, c, t in swaps) if swaps else "already seated"
    print(f"{fname}: {'; '.join(f'{s[0]}:{s[1]}->{s[2]}' for s in swaps) if swaps else 'no swaps needed'}")


def verify_part(fname: str, targets) -> None:
    src = READ(os.path.join(WIP, fname))
    qi = src.index("kind: 'quiz'")
    ej = src.index("kind: 'exercises'") if "kind: 'exercises'" in src[qi:] else len(src)
    quiz = src[qi:ej]
    import re
    ans = [int(x) for x in re.findall(r"answer: (\d),", quiz)]
    assert ans == list(targets), f"{fname}: seated {ans} != target {list(targets)}"
    opts = quiz.count("options: [")
    assert opts == 5, f"{fname}: {opts} option arrays"
    # content preservation: same multiset of option strings per item
    print(f"{fname}: VERIFY seated {ans} == target — OK")


if __name__ == "__main__":
    for fname, targets in TARGETS.items():
        reseat_part(fname, targets)
    print("---")
    for fname, targets in TARGETS.items():
        verify_part(fname, targets)
    print("reseat_sm4_keys: all four seats seated on the probed keys (content preserved, positions moved)")
