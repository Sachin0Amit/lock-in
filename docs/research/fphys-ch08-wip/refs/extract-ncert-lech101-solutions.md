# NCERT Class 12 Chemistry (Rationalised 2022-23) — Unit 1 'Solutions' (lech101)
# THE primary ground for physical-chemistry ch.8 'Solutions and Colligative Properties'
# (CHEMISTRY RUN 25). File on disk: refs/ncert-lech101.txt (2498 lines, fetched RUN 23,
# re-carried this run). CC BY-NC-ND educational register — study-never-reproduce absolute:
# every seat's rosters/numbers/examples re-created as OUR OWN on pin_check_fphys8.py.

## The chapter arc (unit objectives, lines 20-70)
types of solutions; concentration units (mass %, ppm, mole fraction, molarity, molality);
Henry's law; Raoult's law (volatile + non-volatile registers); ideal vs non-ideal; deviation
(positive/negative); azeotropes (min/max boiling); relative lowering of vapour pressure;
elevation of boiling point; depression of freezing point; osmosis and osmotic pressure;
reverse osmosis; abnormal molar masses; van't Hoff factor.

## Table 1.2 — Henry's law constants KH (kbar), in water
gas: KH at 293 K (register): He 144.97; H2 69.16; N2 76.48; O2 34.86; CO2 1.67 (at 298 K per Example 1.6);
KH rises with temperature (solubility of gases falls with T — aquatic species prefer cold water).
- NCERT Example 1.3 (the shape ours rides): N2 bubbled through water at 293 K at 0.987 bar,
  KH(N2, 293 K) = 76.48 kbar = 76,480 bar -> x(N2) = 0.987/76480 = 1.29e-5; water 1 L = 55.5 mol;
  n = 1.29e-5 x 55.5 = 7.16e-4 mol = 0.716 mmol of N2 per litre.
- Applications register: soda bottles sealed under pressure; scuba bends (tanks: 11.7% He,
  56.2% N2, 32.1% O2); anoxia at altitude.

## Raoult's law registers (lines 744-1110)
- Volatile-liquid form: p1 = p1o x1; p2 = p2o x2; total p = p1o x1 + p2o x2.
- NCERT Example 1.8 (the shape ours rides): liquid A (x = 0.688, p1o = 415 mm Hg) + liquid B
  (p2o = 200 mm Hg): p_total = 200 + (415-200) x 0.688 = 347.9 mm Hg; pA = 0.688 x 415 = 285.5;
  pB = 0.312 x 200 = 62.4; yA = 285.5/347.9 = 0.82, yB = 0.18 — vapour richer in the volatile
  component.
- Non-volatile solute form: p1 = x1 p1o; relative lowering (p1o - p1)/p1o = x2 (the colligative gate).
- Ideal solutions: A-A ~ B-B ~ A-B — n-hexane/n-heptane, bromoethane/chloroethane, benzene/toluene.
- Positive deviation (A-B weaker than A-A/B-B): ethanol + acetone (acetone breaks the H-bond
  network); CS2 + acetone. Negative deviation (A-B stronger): phenol + aniline (H-bond phenol
  OH to aniline N lone pair); chloroform + acetone (C-H...O bond) — p falls, max-boiling azeotrope.
- Azeotropes: minimum-boiling (e.g. ethanol/water ~95.4% by mass ethanol, boils 351.5 K < 353.3/373 K)
  and maximum-boiling (e.g. HNO3/water 68% nitric acid, boils 393.7 K > both) — distillation cannot
  pass an azeotrope.

## Colligative constants — Table 1.3 (Kb, Kf in K kg mol-1)
water: Kb 0.52, Kf 1.86 (fp 0.0); acetic acid: Kb 3.07, Kf 3.9 (fp 16.6);
benzene: Kb 2.53, Kf 5.12 (fp 5.5, bp 353.23 K); chloroform: Kb 3.63, Kf 4.68;
CCl4: Kb 5.03, Kf 29.8; (OpenStax 2e Table 11.2 register identical: water 0.512/1.86,
benzene 2.53/5.12, chloroform 3.63/4.68, nitrobenzene 5.24/8.1, acetic 3.07/3.9.)

## The NCERT numeric census (each re-derived in pin_check_fphys8.py)
- Ex 1.7 elevation shape: 18 g glucose in 1 kg water, Kb 0.52 -> DTb = 0.052 K -> boils 373.202 K.
- Ex 1.8 molar-mass-from-elevation shape: benzene bp 353.23 K; 1.80 g solute in 90 g benzene raises
  bp to 354.11 K (DTb 0.88 K), Kb 2.53 -> M2 = 2.53 x 1.8 x 1000 / (0.88 x 90) = 58 g mol-1.
- Ex 1.9 depression shape: 45 g ethylene glycol (M 62) in 600 g water, Kf 1.86 -> m = 0.73/0.6 = 1.2;
  DTf = 2.2 K -> fp 273.15 - 2.2 = 270.95 K (antifreeze register).
- Ex 1.10 molar-mass-from-depression shape: 1.00 g non-electrolyte in 50 g benzene, DTf 0.40 K,
  Kf 5.12 -> M2 = 5.12 x 1.00 x 1000 / (0.40 x 50) = 256 g mol-1.
- Ex 1.11 osmometry shape: 200 cm3 aqueous protein solution, 1.26 g protein, pi = 2.57e-3 bar
  at 300 K, R = 0.083 L bar mol-1 K-1 -> M2 = 1.26 x 0.083 x 300 / (2.57e-3 x 0.200) = 61,022 g mol-1.
- Osmosis register: 0.9% (m/v) NaCl = normal saline (isotonic with blood); > 0.9% hypertonic
  (cells shrink), < 0.9% hypotonic (cells swell); reverse osmosis = pressure > pi applied on the
  solution side; SP membranes (cellulose acetate) desalinate.
- Ex 1.12 abnormal association shape: 2 g benzoic acid in 25 g benzene, DTf 1.62 K, Kf 4.9 ->
  M2 = 4.9 x 2 x 1000 / (25 x 1.62) = 241.98 g mol-1; i = 122/241.98 = 0.504; i = 1 - x/2 with
  x the degree of association -> x = 2 x (1 - 0.504) = 0.992 = 99.2% associated (dimer).
- Ex 1.13 weak-electrolyte i shape: 0.6 mL acetic acid (density 1.06) in 1 L water;
  m = 0.0106 mol/1 kg; DTf(calc) = 1.86 x 0.0106 = 0.0197 K; DTf(obs) = 0.0205 K ->
  i = 0.0205/0.0197 = 1.0406.
- Table 1.4 van't Hoff i at 0.1/0.01/0.001 m: NaCl 1.87/1.94/1.97 (complete 2.00);
  KCl 1.85/1.94/1.98 (2.00); MgSO4 1.21/1.53/1.82 (2.00); K2SO4 2.32/2.70/2.84 (3.00).
- i definitions: i = normal molar mass / abnormal molar mass = observed colligative /
  calculated colligative = moles after association/dissociation / moles before.
- Modified forms: DTb = i Kb m; DTf = i Kf m; pi = i (n2/V) R T; RLVP = i x (n2/n1).

## Concentration-units register (lines 340-500)
molality m = moles solute / kg solvent (temperature-independent — the colligative carrier);
molarity M = moles solute / L solution (temperature-dependent); mole fraction x; mass %;
ppm (mass of solute per 1e6 g solution — the drinking-water register, e.g. fluoride capped).
- NCERT Example 1.1 (shape): 2.5 g acetic acid in 75 g benzene -> m = (2.5/60)/0.075 = 0.556 m.

## OpenStax Chemistry 2e ch.11 'Solutions and Colloids' (CC BY 4.0, fetched live 2026-12-20
## via WebFetch — the second real book; sections 11.3-11.4; the storage law deleted nothing
## because no working PDF was pulled — the live web pages are the copies, URL in REF_LOG)
- Table 11.2 = Table 1.3 above (verified identical constants).
- Ex 11.3 shape: 2.22e3 g ethylene glycol + 2.00e3 g water -> x(glycol) = 0.244, m = 17.9 m.
- Ex 11.5 shape: 0.556 M glucose (density 1.04 g/mL) -> m = 0.59 m (the M->m conversion craft).
- Ex 11.6 vapour-pressure shape: 92.1 g glycerin (M 92.09) + 184.4 g ethanol (M 46.07) at 40 °C,
  p1o(ethanol) 0.178 atm -> n_gly = 1.000, n_eth = 4.003, x_eth = 0.800 -> p_sol = 0.800 x 0.178
  = 0.142 atm.
- Ex 11.7 elevation shape: 0.33 m nonvolatile solute in benzene, Kb 2.53 -> DTb = 0.835 K ->
  bp = 80.1 + 0.835 = 80.9 °C.
