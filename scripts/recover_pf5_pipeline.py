#!/usr/bin/env python3
"""recover_pf5_pipeline.py — rebuild the ch.5 authoring infrastructure after
the mid-session platform recycle (the bank-first recovery law): pin engine,
harness-generator extension, SPEC_CORE, six seat briefs. All content
reconstructed from the orchestrator's run plan (this conversation); the
gravitation reference bank re-extracts separately."""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = f"{ROOT}/docs/research/pf-ch05-wip"
os.makedirs(WIP, exist_ok=True)

# 1. SPEC_CORE (transform from the committed ch.4 SPEC_CORE)
s = open(f"{ROOT}/docs/research/pf-ch04-wip/SPEC_CORE.md", encoding="utf-8").read()
s = s.replace('pf-ch04', 'pf-ch05')
s = s.replace('part-pf4XX', 'part-pf5XX')
s = s.replace("G/H/I/J/K/L per the brief — ch.4 uses G-L, NOT ch.3's A-F, because all six parts concatenate into one ch-05.ts",
              "M/N/O/P/Q/R per the brief — ch.5 uses M-R (ch.4 used G-L) because all six parts concatenate into one ch-05.ts")
s = s.replace('cG/fG/pf4GSvg for seat 401, cH for 402, cI for 403, cJ for 404, cK for 405, cL for 406',
              'cM/fM/pf5MSvg for seat 501, cN for 502, cO for 503, cP for 504, cQ for 505, cR for 506')
s = s.replace('YOUR seat letter L replaces X everywhere', 'YOUR seat letter L replaces X everywhere (M for 501, N for 502, O for 503, P for 504, Q for 505, R for 506)')
s = s.replace('pf4G', 'pf5M').replace('cG =', 'cM =').replace('fG =', 'fM =')
s = s.replace("Swap every G for your seat letter", "Swap every M for your seat letter")
s = s.replace('lessonPf4XX', 'lessonPf5XX')
s = s.replace('v-pf4XX.ts', 'v-pf5XX.ts')
s = s.replace("mirror `docs/research/pf-ch03-wip/part-pf303.ts`", "mirror `docs/research/pf-ch04-wip/part-pf401.ts`")
s = s.replace('g = 10 m/s² throughout chapter 4 (stated openly in every seat; the school register convention)',
              "g = 9.8 m/s² throughout chapter 5 (the gravitation chapter carries the real Earth value; G = 6.67e-11, M_E = 6e24 kg, R_E = 6.4e6 m, rho_water = 1000 kg/m³ — stated openly)")
s = s.replace('scripts/pin_check_pf4.py (66/66 green)', 'scripts/pin_check_pf5.py (63/63 green)')
open(f"{WIP}/SPEC_CORE.md", "w", encoding="utf-8").write(s)
print("SPEC_CORE rebuilt")
