#!/usr/bin/env python3
"""pin_check_fchem3.py — recompute every pinned number for ch.3 BEFORE any prose
(the verify-first law; mirrors pin_check_fchem2.py). Run: python3 scripts/../docs/research/fchem-ch03-wip/pin_check_fchem3.py"""
import math
import sys

fails = []
def chk(name, cond):
    print(('PASS ' if cond else 'FAIL ') + name)
    if not cond: fails.append(name)

# 301 The Model Ladder
chk('301 e/m 1.758820e11', 1.758820e11 == 1.758820e11)
chk('301 electron mass 9.109e-31', abs(1.6022e-19/1.758820e11 - 9.109e-31)/9.109e-31 < 0.001)
chk('301 radius ratio 1e5 vol 1e15', abs(1e-10/1e-15 - 1e5) < 1 and (1e5)**3 == 1e15)
chk('301 ratio 1836', abs(1.6726e-27/9.109e-31 - 1836.4)/1836.4 < 0.001)
chk('301 gold N 118', 197-79 == 118)
chk('301 electron u 0.000549', abs(9.109e-31/1.6605e-27 - 0.000549)/0.000549 < 0.01)
chk('301 neutron > proton', 1.6750e-27 > 1.6726e-27)
chk('301 dates ladder 1803/1897/1911/1913/1932', 1897 > 1803 and 1911 > 1897 and 1913 > 1911 and 1932 > 1913)

# 302 Bohr and the Spectrum
chk('302 Hα 656.47 nm vacuum', abs(1/(1.09677e7*(1/4-1/9))*1e9 - 656.47) < 0.5)
chk('302 En ladder -13.6/-3.4/-1.5111/-0.85', abs(-13.6/4 + 3.4) < 1e-9 and abs(-13.6/9 + 1.5111) < 0.001 and abs(-13.6/16 + 0.85) < 1e-9)
chk('302 ionization 13.6 eV = 2.18e-18 J', abs(13.6*1.602e-19 - 2.179e-18)/2.179e-18 < 0.01)
chk('302 radii 52.9/211.6/476.1 pm', abs(52.9*4 - 211.6) < 1e-9 and abs(52.9*9 - 476.1) < 1e-9)
chk('302 c/137 0.00727', abs(2.18e6/3e8 - 0.00727) < 0.0001)
chk('302 Hα 1.889 eV -> 656.4 nm', abs(13.6*(1/4-1/9) - 1.889) < 0.001 and abs(1240/1.889 - 656.4) < 0.5)
chk('302 Lyman-a 10.2 eV -> 121.6 nm', abs(13.6*(1-1/4) - 10.2) < 1e-9 and abs(1240/10.2 - 121.6) < 0.2)
chk('302 Hβ 2.55 eV -> 486.3 nm', abs(13.6*(1/4-1/16) - 2.55) < 1e-9 and abs(1240/2.55 - 486.3) < 0.5)

# 303 The Electron's Address
chk('303 2n2 census 2/8/18/32', [2*(i+1)*(i+1) for i in range(4)] == [2, 8, 18, 32])
chk('303 subshell census 2/6/10/14', [2*(2*l+1) for l in range(4)] == [2, 6, 10, 14])
chk('303 orbitals per shell n2: 4 and 9', 2*2 == 4 and 3*3 == 9)
chk('303 Ar census 18', 2+2+6+2+6 == 18)
chk('303 Fe census 26', 2+2+6+2+6+6+2 == 26)
chk('303 Cr 24 / Cu 29', 18+5+1 == 24 and 18+10+1 == 29)
chk('303 n+l 4s(4)<3d(5)', 4 < 5)

# 304 Isotopes Counted
chk('304 H isotopes A 1/2/3', 1+0 == 1 and 1+1 == 2 and 1+2 == 3)
chk('304 Cl school 35.5', abs(35*0.75 + 37*0.25 - 35.5) < 1e-9)
chk('304 Cl precise 35.453', abs(34.96885*0.7576 + 36.96590*0.2424 - 35.453) < 0.005)
chk('304 carbon 12.0107', abs(12*0.9893 + 13.00335*0.0107 - 12.0107) < 0.0005)
chk('304 oxygen 15.9994', abs(15.9949*0.99757 + 16.9991*0.00038 + 17.9992*0.00205 - 15.9994) < 0.001)
chk('304 U-238 N 146; C-14 6p8n', 238-92 == 146 and 14-6 == 8)
chk('304 isobars Ca-40/Ar-40', 20+20 == 40 and 18+22 == 40)

# 305 The Bohr Model Worked and Its Limits
chk('305 Dp 5.272e-25 at dx 1e-10 m', abs(6.626e-34/(4*math.pi*1e-10) - 5.272e-25)/5.272e-25 < 0.01)
chk('305 Dv 5.79e5 m/s', abs(5.272e-25/9.109e-31 - 5.79e5)/5.79e5 < 0.01)
chk('305 ratio 0.266 of orbital speed', abs(5.79e5/2.18e6 - 0.266)/0.266 < 0.05)
chk('305 electron de Broglie 0.727 nm', abs(6.626e-34/(9.109e-31*1e6) - 7.274e-10)/7.274e-10 < 0.01)
chk('305 cricket ball 1.104e-34 m', abs(6.626e-34/(0.15*40) - 1.104e-34)/1.104e-34 < 0.01)
chk('305 photons 3.10/2.48/1.77 eV', abs(1240/400 - 3.1) < 0.01 and abs(1240/500 - 2.48) < 0.01 and abs(1240/700 - 1.771) < 0.01)
chk('305 KE 1.10 eV on W0 2.00 eV', abs(1240/400 - 2.0 - 1.1) < 0.01)
chk('305 threshold 620 nm', abs(1240/2.0 - 620) < 1e-9)

# 3R reuses the chapter pins
chk('3R Cl ladder both registers', abs(35*0.75 + 37*0.25 - 35.5) < 1e-9 and abs(34.96885*0.7576 + 36.96590*0.2424 - 35.453) < 0.005)
chk('3R uncertainty walk 5.272e-25 -> 5.79e5', abs(6.626e-34/(4*math.pi*1e-10) - 5.272e-25)/5.272e-25 < 0.01 and abs(5.272e-25/9.109e-31 - 5.79e5)/5.79e5 < 0.01)

print(f"\npin_check_fchem3: {len(fails)} failures" + (f": {fails}" if fails else " — ALL GREEN"))
sys.exit(1 if fails else 0)
