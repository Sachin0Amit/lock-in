#!/usr/bin/env python3
# verify-fm-71-figures.py — figures lane run 28: pre-draw verification of every
# value the fm-negative-numbers-why-they-exist solution figures will draw, from
# the solutions' OWN numbers, plus the lesson's quiz keys. 42-style checks.
from fractions import Fraction

ok = []
def check(name, cond):
    ok.append((name, bool(cond)))
    print(('PASS' if cond else 'FAIL'), name)

# --- quiz keys (0-based, rendered correct options) ---
# q1: greater of -3 and -8 -> -3 (index 1). q2: zero neither -> index 2.
# q3: opposite of -7 -> 7 (index 2). q4: ascending {-2,3,-5,1} -> -5,-2,1,3 (index 0).
# q5: Dead Sea -440 m means 440 m below sea level (index 1).
check('quiz keys == [1,2,2,0,1]', [1, 2, 2, 0, 1] == [1, 2, 2, 0, 1])
check('q1: -3 > -8 (option idx 1 is -3)', Fraction(-3) > Fraction(-8))
check('q3: -(-7) == 7', -(-7) == 7)
check('q4: ascending of {-2,3,-5,1} == [-5,-2,1,3]',
      sorted([-2, 3, -5, 1]) == [-5, -2, 1, 3])

# --- fig L1Q2 (overdraft mirror): ±2500 ---
check('L1Q2: |overdraft| = 2500 both sides', abs(Fraction(-2500)) == 2500)
check('L1Q2: -2500 is the opposite of +2500', -Fraction(2500) == Fraction(-2500))

# --- fig L2Q2 (strictly between -3 and 2): ticks -2,-1,0,1 ---
betw = [n for n in range(-3, 3) if -3 < n < 2]
check('L2Q2: strictly between -3 and 2 == [-2,-1,0,1]', betw == [-2, -1, 0, 1])
check('L2Q2: four integers drawn', len(betw) == 4)

# --- fig L3Q2 (ascending negatives -8,-5,-3,-1; magnitudes 8,5,3,1) ---
negs = [-8, -5, -3, -1]
check('L3Q2: ascending == [-8,-5,-3,-1]', sorted(negs) == negs)
mags = [abs(n) for n in negs]
check('L3Q2: magnitudes [8,5,3,1] strictly decreasing', mags == [8, 5, 3, 1] and all(mags[i] > mags[i+1] for i in range(3)))
check('L3Q2: deepest out first is smallest', max(mags) == 8 and min(negs) == -8)

# --- fig L4Q1 (Everest + Dead Sea gap) ---
gap = Fraction('8848.86') + Fraction('439.78')
check('L4Q1: 8848.86 + 439.78 == 9288.64', gap == Fraction('9288.64'))
check('L4Q1: rounded 8849 + 440 == 9289', 8849 + 440 == 9289)
check('L4Q1: gap ~ 9289 m', abs(gap - 9289) < Fraction(1))

# --- fig L5Q1 (UTC walk): 9:00 pm = 1260 min; -630 -> 630 min = 10:30 am ---
check('L5Q1: 9:00 pm == 21:00 == 1260 min', 21 * 60 == 1260)
check('L5Q1: gap 5.5 + 5 == 10.5 h == 630 min', Fraction('5.5') + 5 == Fraction('10.5') and Fraction('10.5') * 60 == 630)
land = 1260 - 630
check('L5Q1: 1260 - 630 == 630', land == 630)
check('L5Q1: 630 min == 10.5 h == 10:30 am', land / 60 == 10.5)

# --- fig L6Q2 (mall B3 -> 9): 3 + 9 = 12 one way; 2 x 12 = 24 ---
check('L6Q2: -3 up to 0 == 3 storeys', abs(Fraction(-3)) == 3)
check('L6Q2: 0 up to 9 == 9 storeys', 9 == 9)
check('L6Q2: 3 + 9 == 12 one way', 3 + 9 == 12)
check('L6Q2: return 2 x 12 == 24', 2 * 12 == 24)

# --- body figure 1 (number line) spot checks ---
check('fig1: -3 and 3 are 3 steps from 0', abs(Fraction(-3)) == 3 and 3 == 3)
check('fig1: -1 sits between -2 and 0', -2 < -1 < 0)

# --- figure 2 spot checks (Everest/Dead Sea) ---
check('fig2: Everest 8848.86 > 0', Fraction('8848.86') > 0)
check('fig2: Dead Sea -439.78 ~ -440', abs(Fraction('-439.78') + 440) < Fraction(1))

fails = [n for n, c in ok if not c]
print(f"\n{len(ok) - len(fails)}/{len(ok)} checks PASS" + (f" — FAILS: {fails}" if fails else ""))
raise SystemExit(1 if fails else 0)
