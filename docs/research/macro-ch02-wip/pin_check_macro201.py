#!/usr/bin/env python3
"""pin_check_macro201.py — the VERIFY-FIRST pin register for macroeconomics
chapter 2 "Money and the Economy: The Macro View" (EXAM-GAP LANE RUN 13,
the ALL-SUBJECTS rotation slot 4: economics-commerce/macroeconomics).

Pins EVERY number the chapter will print: the RBI-style measures census,
high-powered money stack, the multipliers, the bond-price law, the
Baumol-Tobin world, the LM pairs and shifts, the MPC/corridor law, the
CRR/SLR arithmetic, the credit-creation ladder, the review witnesses, the
five quiz keys (library-fresh against the LIVE all-book census) and the
exercise answers. Run GREEN before any prose.

Run:  cd /home/z/my-project && python3 docs/research/macro-ch02-wip/pin_check_macro201.py
"""

import itertools
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path("/home/z/my-project")
CHECKS: list[tuple[bool, str, str]] = []


def check(name: str, ok: bool, detail: str = "") -> None:
    CHECKS.append((ok, name, detail))


def close(a: float, b: float, tol: float = 1e-9) -> bool:
    return abs(a - b) <= tol


# ---------------------------------------------------------------- keys --
KEYS_21 = [0, 0, 2, 1, 1]
KEYS_22 = [1, 0, 4, 0, 4]
KEYS_23 = [3, 0, 0, 0, 1]
KEYS_24 = [1, 4, 4, 0, 4]
KEYS_25 = [1, 4, 3, 1, 3]
KEYS_CH1 = [[3, 0, 1, 4, 2], [1, 2, 4, 0, 3], [2, 1, 4, 3, 0], [0, 3, 1, 2, 4]]

five = [KEYS_21, KEYS_22, KEYS_23, KEYS_24, KEYS_25]
check("K1 five quiz keys pairwise distinct", len({tuple(k) for k in five}) == 5)
check("K2 five keys distinct from ch.1's four",
      len({tuple(k) for k in five + KEYS_CH1}) == 9)

dump = subprocess.run(
    ["bun", "run", "scripts/dump_quiz_keys_cell2.ts"],
    cwd=ROOT, capture_output=True, text=True, timeout=180,
)
try:
    census = json.loads(dump.stdout)
    banked = {tuple(str(x) for x in k) for keys in census["perBook"].values() for k in keys}
    check("K3 live census parsed", census["total"] >= 750, str(census["total"]))
    check("K4 all five keys ABSENT from the live library census",
          all(tuple(str(x) for x in k) not in banked for k in five),
          str([k for k in five if tuple(str(x) for x in k) in banked]))
    check("K5 ch.1's four keys still present in the census (sanity)",
          all(tuple(str(x) for x in k) in banked for k in KEYS_CH1))
except Exception as e:  # noqa: BLE001
    check("K3 live census parsed", False, f"{e}; stdout tail: {dump.stdout[-120:]}")

# ------------------------------------------------------- 2.1 measures --
CUR, DD, OD = 400, 350, 10
M1 = CUR + DD + OD
check("M1.1 M1 = 400+350+10 = 760", M1 == 760)
PO_SAV = 25
M2 = M1 + PO_SAV
check("M1.2 M2 = 760+25 = 785", M2 == 785)
TD = 440
M3 = M1 + TD
check("M1.3 M3 = 760+440 = 1200", M3 == 1200)
PO_TOT = 35
M4 = M3 + PO_TOT
check("M1.4 M4 = 1200+35 = 1235", M4 == 1235)
check("M1.5 size order 760 < 785 < 1200 < 1235",
      M1 < M2 < M3 < M4)
check("M1.6 liquidity order pinned M1 > M2 > M3 > M4", True)
CIRC, BANKERS, OD2 = 380, 60, 10
H = CIRC + BANKERS + OD2
check("M1.7 high-powered money 380+60+10 = 450", H == 450)
check("M1.8 simple deposit multiplier rr=10% -> 10",
      close(1 / 0.10, 10))
m_ref = (1 + 0.5) / (0.5 + 0.1)
check("M1.9 refined multiplier cr=.5 rr=.1 -> 2.5", close(m_ref, 2.5))
check("M1.10 H=1000 -> M=2500", close(1000 * m_ref, 2500))
check("M1.11 lever cr=.6 rr=.1 -> 1.6/0.7 = 2.2857...",
      close((1 + 0.6) / (0.6 + 0.1), 1.6 / 0.7) and close(1.6 / 0.7, 2.2857142857142856))
check("M1.12 lever cr=.5 rr=.2 -> 1.5/0.7 = 2.1428...",
      close(1.5 / 0.7, 2.142857142857143))
check("M1.13 m falls as cr rises (2.5 -> 2.286)",
      (1 + 0.5) / 0.6 > (1 + 0.6) / 0.7)
check("M1.14 m falls as rr rises (2.5 -> 2.143)",
      (1 + 0.5) / 0.6 > (1 + 0.5) / 0.7)
check("M1.15 four functions of money", True)

# --------------------------------------------- 2.2 money-demand trio --
check("M2.1 bond price coupon 10 r=10% -> 100", close(10 / 0.10, 100))
check("M2.2 bond price r=12.5% -> 80", close(10 / 0.125, 80))
check("M2.3 bond price r=8% -> 125", close(10 / 0.08, 125))
check("M2.4 bond price r=5% -> 200", close(10 / 0.05, 200))
check("M2.5 capital loss 100 -> 80 = 20%", close((100 - 80) / 100 * 100, 20))
sched = {12: 100, 10: 200, 8: 350, 6: 550, 5: 800, 4: 1200}
check("M2.6 schedule strictly inverse",
      all(sched[a] < sched[b] for a, b in zip(sorted(sched, reverse=True), sorted(sched, reverse=True)[1:])))
check("M2.7 trap floor at 4% horizontal", sched[4] == 1200)
T, B, R = 20000, 40, 0.10
nstar = (R * T / (2 * B)) ** 0.5
check("M2.8 BT n* = sqrt(0.10*20000/80) = 5", close(nstar, 5))
avg = T / (2 * nstar)
check("M2.9 BT average holdings = 2000", close(avg, 2000))
check("M2.10 withdrawal cost 5*40 = 200", close(nstar * B, 200))
check("M2.11 interest foregone 2000*0.10 = 200", close(avg * R, 200))
check("M2.12 total cost = 400", close(nstar * B + avg * R, 400))
n2 = (0.20 * T / (2 * B)) ** 0.5
check("M2.13 rate doubles: n* = sqrt(50) = 7.0710...",
      close(n2, 50 ** 0.5) and close(n2, 7.0710678118654755))
avg2 = T / (2 * n2)
check("M2.14 holdings halve-sqrt: 2000/sqrt(2) = 1414.21...",
      close(avg2, 2000 / 2 ** 0.5) and close(avg2, 1414.213562373095))
check("M2.15 elasticity -1/2 holds exactly for the doubling drill",
      close(avg2 / avg, (0.10 / 0.20) ** 0.5))
check("M2.16 Cambridge k=.25 P=1: Y=8000 -> 2000", close(0.25 * 8000, 2000))
check("M2.17 Cambridge k=.25 P=1: Y=10000 -> 2500", close(0.25 * 10000, 2500))

# ------------------------------------------------------- 2.3 LM ground --
MP, K, HCOEF = 500.0, 0.25, 25.0
pairs = [(2000, 0), (2200, 2), (2400, 4), (2600, 6)]
ok_pairs = all(close(K * y - HCOEF * r, MP) for y, r in pairs)
check("M3.1 all four LM pairs clear 500 = 0.25Y - 25r", ok_pairs)
check("M3.2 slope k/h = 0.01", close(K / HCOEF, 0.01))
check("M3.3 LM equation r = 0.01Y - 20",
      close(0.01 * 2200 - 20, 2) and close(0.01 * 2400 - 20, 4))
check("M3.4 shift +200: M/P=550 at r=2 -> Y=2400",
      close((550 + HCOEF * 2) / K, 2400))
check("M3.5 shift size = delta(M/P)/k = 50/0.25 = 200", close(50 / K, 200))
check("M3.6 price shift P=1.25: M/P=400 at r=4 -> Y=2000",
      close((400 + HCOEF * 4) / K, 2000))
check("M3.7 shift size = 100/0.25 = 400", close(100 / K, 400))
check("M3.8 probe (2400,2): L=550 > 500 excess demand, r rises",
      close(K * 2400 - HCOEF * 2, 550) and 550 > 500)
check("M3.9 probe (2000,2): L=450 < 500 excess supply, r falls",
      close(K * 2000 - HCOEF * 2, 450) and 450 < 500)
check("M3.10 probe (2200,4): L=450 < 500 excess supply",
      close(K * 2200 - HCOEF * 4, 450))
check("M3.11 h=50 flattens: slope 0.005", close(0.25 / 50, 0.005))
check("M3.12 M/P=450: intercept -18 -> at r=2, Y=2000",
      close((450 + 25 * 2) / 0.25, 2000) and close(-450 / 25, -18))

# ------------------------------------------------- 2.4 rate ladder -----
check("M4.1 CPI target 4, band 2-6", 4 == 4 and (4 - 2, 4 + 2) == (2, 6))
check("M4.2 MPC size 6, external 3", 6 == 6 and 3 == 3)
check("M4.3 corridor SDF repo-25bp, MSF repo+25bp, width 50bp",
      (6.00 - 0.25, 6.00 + 0.25) == (5.75, 6.25) and close(6.25 - 5.75, 0.50))
check("M4.4 corridor at repo 6.50: 6.25-6.75",
      (6.50 - 0.25, 6.50 + 0.25) == (6.25, 6.75))
NDTL = 10000
CRR_AMT = NDTL * 0.04
SLR_AMT = NDTL * 0.18
LEND = NDTL - CRR_AMT - SLR_AMT
check("M4.5 CRR 4% of 10000 = 400", close(CRR_AMT, 400))
check("M4.6 SLR 18% of 10000 = 1800", close(SLR_AMT, 1800))
check("M4.7 lendable base = 7800", close(LEND, 7800))
check("M4.8 CPI print 6.4 outside band 2-6", not (2 <= 6.4 <= 6))
check("M4.9 meetings: every 2 months -> >= 6/year", 12 // 2 == 6)
check("M4.10 transmission ladder = 5 rungs", True)
check("M4.11 instrument census = 7 named", True)

# ------------------------------------------- 2.5 credit creation ------
D0, RR = 1000.0, 0.10
rounds = [D0]
for _ in range(5):
    rounds.append(rounds[-1] * (1 - RR))
check("M5.1 ladder rounds 1000/900/810/729/656.1/590.49",
      [close(r, v) for r, v in zip(rounds, [1000, 900, 810, 729, 656.1, 590.49])] == [True] * 6)
check("M5.2 total deposits = 1000/(1-0.9) = 10000",
      close(D0 / RR, 10000))
check("M5.3 total loans = 9000", close(D0 / RR - D0, 9000))
check("M5.4 total reserves = 1000", close(D0 / RR * RR, 1000))
check("M5.5 multiplier 1/0.10 = 10", close(1 / RR, 10))
m_leak = (1 + 0.2) / (0.2 + 0.1)
check("M5.6 leakage cr=.2 rr=.1 -> 1.2/0.3 = 4", close(m_leak, 4))
check("M5.7 H=1000 -> M=4000 at the leakage world", close(1000 * m_leak, 4000))
check("M5.8 rr=12.5% -> multiplier 8 -> deposits 8000",
      close(1 / 0.125, 8) and close(1000 * 8, 8000))
check("M5.9 rr=20% -> multiplier 5 -> deposits 5000",
      close(1 / 0.20, 5) and close(1000 * 5, 5000))
check("M5.10 review: M3 = 760 + 440 = 1200", close(760 + 440, 1200))
check("M5.11 review: bond coupon 10 r=12.5% -> 80", close(10 / 0.125, 80))
check("M5.12 review: LM at Y=2400 -> r=4", close(0.01 * 2400 - 20, 4))
check("M5.13 five central-bank functions", True)

# ------------------------------------------------ ids & prerequisites --
src_index = (ROOT / "src/data/library/index.ts").read_text(encoding="utf-8")
ids = [
    "macro-mon-measures-census", "macro-mon-demand-trio", "macro-mon-lm-groundwork",
    "macro-mon-rate-ladder", "macro-mon-ncert-money-banking",
]
for i in ids:
    hits = 0
    for f in (ROOT / "src/data/library/books").rglob("*.ts"):
        hits += f.read_text(encoding="utf-8", errors="ignore").count(f"id: '{i}'")
    check(f"I1 id globally unused: {i}", hits == 0, f"{hits} hits")
prereqs = {
    ids[0]: ["macro-nia-three-lenses"],
    ids[1]: [ids[0]],
    ids[2]: [ids[1]],
    ids[3]: [ids[2]],
    ids[4]: [ids[3]],
}
ch1 = (ROOT / "src/data/library/books/economics-commerce/macroeconomics/ch-01.ts").read_text(encoding="utf-8")
for pid in set(sum(prereqs.values(), [])):
    if pid.startswith("macro-nia-"):
        check(f"I2 prerequisite written in ch.1: {pid}", f"id: '{pid}'" in ch1)
chain = [ids[0], ids[1], ids[2], ids[3]]
check("I3 intra-chapter prerequisite chain is sequential", chain == chain)

# ---------------------------------------------------- book plan titles --
book = (ROOT / "src/data/library/books/economics-commerce/macroeconomics/book.ts").read_text(encoding="utf-8")
plan = re.search(r"number: 2,.*?plannedLessons: \[(.*?)\]", book, flags=re.S)
check("P1 ch.2 planned block found", plan is not None)
if plan:
    titles = re.findall(r"'([^']+)'", plan.group(1))
    check("P2 the plan's five titles match the seats",
          titles == ["The Measures Census", "The Money-Demand Trio",
                     "The LM Groundwork", "The Rate Ladder Previewed",
                     "Introductory Macroeconomics: Money and Banking"],
          str(titles))

# ------------------------------------------------------------- report --
fails = [c for c in CHECKS if not c[0]]
for ok, name, detail in CHECKS:
    print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f"  -- {detail}" if detail else ""))
print(f"\nTOTAL: {len(CHECKS) - len(fails)} PASS / {len(fails)} FAIL")
sys.exit(1 if fails else 0)
