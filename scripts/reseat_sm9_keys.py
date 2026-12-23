#!/usr/bin/env python3
"""reseat_sm9_keys.py — ENG RUN 35 quiz-key re-seat at source.

RUN 33's probed-FREE contract banked the four ch.9 quiz keys in
docs/research/sm-ch09-wip/seated_keys.json (9.1 [1,0,4,1,3], 9.2 [3,2,0,0,1],
9.3 [3,4,1,0,0], 9.4 [0,3,1,4,4] — probed FREE vs the LIVE 749-key census +
the 29-key som bank by scripts/probe_sm9_keys.py), but the authoring seats
landed with quiz answer indices that DRIFTED from the contract (the live
seats carry [1,2,2,1,3]/[1,3,1,2,1]/[1,0,1,1,1]/[1,0,1,2,2]) — the RUN 32
reseat_sm8_keys.py drift class exactly. Fix at source: per item, SWAP the
correct option with the option at the probed index (contents exchanged,
positions intact), set answer to the probed index, and remap the explain's
'Option N' mentions by the same permutation so every distractor reference
stays truthful. Parts backed up to /tmp before the edits; on ANY verify
failure the four parts are restored and nothing stands.

Run: cd /home/z/my-project/lock-in && python3 scripts/reseat_sm9_keys.py
"""
import json
import re
import shutil
import subprocess
import sys

ROOT = "/home/z/my-project/lock-in"
WIP = ROOT + "/docs/research/sm-ch09-wip"

PROBED = {
    "part-som901.ts": [1, 0, 4, 1, 3],
    "part-som902.ts": [3, 2, 0, 0, 1],
    "part-som903.ts": [3, 4, 1, 0, 0],
    "part-som904.ts": [0, 3, 1, 4, 4],
}

# mention corrections for writer slips (original mention digit -> the original
# option index the sentence actually describes, applied BEFORE the swap
# permutation) — none known for ch.9; extend if the V6b ghost check ever fails
MENTION_FIX = {}

OPT_RE = re.compile(r"'((?:[^'\\]|\\.)*)'")
MENTION_RE = re.compile(r"([Oo]ption )([0-9])")


def parse_item(src, ans_m):
    """Given the file text and the match of `answer: N, explain: '`, return
    the item's parse: options (5 literals with spans), answer, explain span."""
    ans_start = ans_m.start()
    opt_open = src.rindex("options: [", 0, ans_start)
    i = opt_open + len("options: [")
    depth = 1
    instr = False
    while depth > 0:
        ch = src[i]
        if instr:
            if ch == "\\":
                i += 1
            elif ch == "'":
                instr = False
        else:
            if ch == "'":
                instr = True
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
        i += 1
    opt_close = i - 1  # index of ']'
    opt_span = src[opt_open + len("options: ["):opt_close]
    base = opt_open + len("options: [")
    # spans cover the FULL literal INCLUDING its quotes (replacement re-quotes)
    lits = [(base + m.start(0), base + m.end(0), m.group(1)) for m in OPT_RE.finditer(opt_span)]
    assert len(lits) == 5, f"expected 5 options, found {len(lits)}"
    # explain literal
    ex_open = src.index("explain: '", ans_m.start()) + len("explain: '")
    j = ex_open
    while True:
        if src[j] == "\\":
            j += 2
            continue
        if src[j] == "'":
            break
        j += 1
    return {
        "opt_base": opt_open + len("options: ["),
        "lits": lits,  # (start, end, content) absolute offsets
        "answer": int(ans_m.group(1)),
        "ans_span": (ans_m.start(1), ans_m.end(1)),
        "ex_start": ex_open,
        "ex_end": j,
    }


def reseat_file(fname):
    path = f"{WIP}/{fname}"
    src = open(path, encoding="utf-8").read()
    probed = PROBED[fname]
    edits = []  # (start, end, replacement)
    quiz_answers = []
    # locate the quiz items: the five `answer: N, explain: '` matches that
    # follow `kind: 'quiz'`
    quiz_pos = src.index("kind: 'quiz'")
    ans_ms = [m for m in re.finditer(r"answer: (\d), explain: '", src) if m.start() > quiz_pos]
    end_pos = src.find("kind: 'exercises'", quiz_pos)
    if end_pos == -1:
        end_pos = len(src)
    ans_ms = [m for m in ans_ms if m.start() < end_pos][:5]
    assert len(ans_ms) == 5, f"{fname}: expected 5 quiz items, found {len(ans_ms)}"
    for j, m in enumerate(ans_ms):
        it = parse_item(src, m)
        c, t = it["answer"], probed[j]
        quiz_answers.append((c, t))
        # 1. swap option literals if needed (full-literal spans, re-quoted)
        if c != t:
            a = it["lits"][c]
            b = it["lits"][t]
            edits.append((a[0], a[1], "'" + b[2] + "'"))
            edits.append((b[0], b[1], "'" + a[2] + "'"))
            edits.append((it["ans_span"][0], it["ans_span"][1], str(t)))
        # 2. remap the explain's Option-N mentions
        seg = src[it["ex_start"]:it["ex_end"]]
        sigma = {c: t, t: c} if c != t else {}
        fix = MENTION_FIX.get((fname, j), {})
        out, last = [], 0
        for mm in MENTION_RE.finditer(seg):
            d = int(mm.group(2))
            d0 = fix.get(d, d)          # writer-slip correction (original index)
            d1 = sigma.get(d0, d0)      # swap permutation
            if d1 != d:
                out.append(seg[last:mm.start(2)])
                out.append(str(d1))
                last = mm.end(2)
        out.append(seg[last:])
        new_seg = "".join(out)
        if new_seg != seg:
            edits.append((it["ex_start"], it["ex_end"], new_seg))
    # apply edits in reverse order (disjoint spans)
    for s, e, rep in sorted(edits, key=lambda x: -x[0]):
        src = src[:s] + rep + src[e:]
    open(path, "w", encoding="utf-8").write(src)
    print(f"{fname}: seated {[t for _, t in quiz_answers]} "
          f"(was {[c for c, _ in quiz_answers]}); {len(edits)} edits")


def main():
    # pre-seat backups (restore points)
    for f in PROBED:
        shutil.copy(f"{WIP}/{f}", f"/tmp/preseat-{f[9:13]}.ts")
    for f in PROBED:
        reseat_file(f)
    # verify: re-import the parts and read the live keys; on ANY failure
    # restore the four parts from the pre-seat backups and exit 1
    js = ""
    for i, f in enumerate(("901", "902", "903", "904")):
        js += (f"const m{i} = await import('/home/z/my-project/lock-in/docs/research/"
               f"sm-ch09-wip/part-som{f}.ts')\n"
               f"keys.push(JSON.stringify(m{i}.lessonSom{f}.blocks"
               f".filter(b => b.kind === 'quiz')[0].items.map(it => it.answer)))\n")
    js = "const keys = []\n" + js + "console.log(keys.join(' '))\n"
    out = subprocess.run(["bun", "-e", js], capture_output=True, text=True, cwd=ROOT)
    live = [k.replace(" ", "") for k in out.stdout.strip().split()]
    want = [json.dumps(k).replace(" ", "") for k in PROBED.values()]
    print("live keys :", " ".join(live) if live else "(bun import failed)")
    if out.returncode != 0:
        print("bun stderr head:", out.stderr.strip().splitlines()[:3])
    print("probed    :", " ".join(want))
    if live != want:
        for f in PROBED:
            shutil.copy(f"/tmp/preseat-{f[9:13]}.ts", f"{WIP}/{f}")
        print("RE-SEAT FAILED — the four parts restored from the pre-seat backups; NO changes stand")
        return 1
    print("RE-SEAT VERIFIED: live quiz keys == the probed-FREE contract")
    return 0


if __name__ == "__main__":
    sys.exit(main())
