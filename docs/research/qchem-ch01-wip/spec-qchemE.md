# SPEC seat E — qchem-bohr-experimental-facts (Quantum Chemistry ch.1, lesson 1.5)

EXAM-GAP LANE RUN 9, rotation slot 10. Pin register (GREEN 128/128): docs/research/qchem-ch01-wip/pin_check_qchem1.py
LAW: ENGINE WINS OVER PROSE. No number outside the register.

## Output files
1. PART: /home/z/my-project/docs/research/qchem-ch01-wip/part-qchemE.ts — exports `lessonQchemE: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch01-wip/v-qchemE.ts — ENGINE + PINS; final line
   exactly `qchemE TOTAL: N pass, M fail`; exit 1 on fail. Run: bun docs/research/qchem-ch01-wip/v-qchemE.ts

## STAGED SAVES mandatory.

## Lesson identity
- id: 'qchem-bohr-experimental-facts'; number: '1.5'; title: "Experimental Facts in Favour of Bohr's Theory"
- prerequisites: ['qchem-bohrs-chemical-seed', 'qchem-the-dual-register']
- concepts: Franck-Hertz experiment, excitation potential, Moseley's law, characteristic X-rays, Pickering series,
  fine structure, Sommerfeld correction
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'xray-kalpha-reference']
- NO 'words' field.

## THE VOICE
Cengage rules. The chapter's court scene: four independent probes took Bohr's 1913 arithmetic to the lab and it
answered — the Franck-Hertz plateaus (energy quantization DIRECTLY), Moseley's K-alpha line (the Z-scaling with
screening), the He+ Pickering coincidences (the Z^2 series law), Sommerfeld's fine structure (the relativistic
margin). Each probe stated, each pinned number verified, each honest gap named (0.27% at the Hg line; sub-0.5%
Moseley ratios; heavy-element drift of the screening). The close: the deeper 1925-26 theory replaced the orbits —
but the ladder arithmetic survived as the chemist's first quantum register.

## Numbers you MUST use (no others)
- Franck-Hertz 1914: Hg vapor; excitation plateau at 4.9 V; the 253.7 nm Hg resonance line = 4.8870 eV
  (from hc = 1239.841984 eV nm); 4.9 eV predicts 253.03 nm — the 0.27% honest gap; the energy-transfer story
  (inelastic collisions only above the plateau); the successive-plateau spacing repeated 4.9 V.
- Moseley 1913-14: sqrt(nu) = a (Z - 1) for K-alpha; the screened-Bohr arithmetic nu = (3/4) c R_inf (Z-1)^2:
  Fe (Z=26): nu = 1.5421e18 Hz -> 6377.7 eV -> 194.40 pm vs measured 6404 eV (sqrt ratio 1.0021);
  Cu (Z=29): nu = 1.9344e18 Hz -> 8000.1 eV -> 154.98 pm vs measured 8047.8 eV (sqrt ratio 1.0030);
  the fixed-shell Z^2 check: sqrt(nu)(Cu)/sqrt(nu)(Fe) = 28/25 exactly in the screened form;
  the heavy-element drift named honestly (screening is not exactly 1 for heavy atoms).
- Pickering series (the lab-census side): He+ 6->4, 8->4, 10->4 coincide with H Balmer alpha/beta/gamma
  (656.470/486.274/434.173 nm); the Fowler-Evans 1912-13 story told honestly (the pure-He tube settled the
  identity; the series is He+, not hydrogen).
- Sommerfeld 1915-16: the fine structure rides alpha^2 = 5.3251e-5; the n=2 fraction ~alpha^2/4 = 1.33e-5;
  the H-alpha split scale 656.4696 x alpha^2/4 = 0.00874 nm — stated as the SCALE of the correction
  (the measured doublet structure is finer bookkeeping, named qualitatively).
- Historical: Franck-Hertz 1914 (the Nobel pair 1925); Moseley 1913-14 (killed at Gallipoli 1915 — the honest
  biography note); Pickering 1896; Fowler 1912; Evans 1913; Sommerfeld 1915. No invented quotes.

## Figures (>= 4 body, builders qchemEFig1..N; slate census; helper prefix qchemE*)
  Fig1 The Franck-Hertz tube and curve — the tube schematic beside the collector-current curve with the pinned
    4.9-V plateaus marked.
  Fig2 The Moseley line — sqrt(nu) vs (Z-1) through the two pinned K-alpha points, the screened-Bohr slope named.
  Fig3 The coincidence strip — the He+ 6->4/8->4/10->4 lines sitting exactly on H Balmer alpha/beta/gamma.
  Fig4 The fine-structure zoom — H-alpha drawn with an EXAGGERATED 0.00874-nm-scale split, the exaggeration factor
    named in the caption (honest scale note).
Solution figures >= 3 rebuilt from each solution's own numbers.

## Quiz (kind:'quiz' BLOCK; pinned key [2,4,1,0,3])
Q themes: what the Franck-Hertz plateau measures; the 4.9 eV <-> 253.7 nm pairing; Moseley's (Z-1) screening shift;
the He+ series identity; the alpha^2 fine-structure scale. Explains > 40 chars; no carets.

## Exercises (census 2/3/3/3/2/2; steps arrays; terminal answers)
Pinned answers include: the 253.7 nm line energy 4.8870 eV; the Fe K-alpha screened prediction 6377.7 eV;
the Cu/Fe sqrt(nu) ratio 28/25; the He+ 8->4 wavelength 486.274 nm; the H-alpha fine-split scale 0.00874 nm.
>= 3 solution figures.

## Formula cards (>= 4, double-backslashed)
Moseley sqrt(nu) = a (Z - b); the screened-Bohr K-alpha nu = (3/4) c R_inf (Z-1)^2; E = hc/lambda;
Delta E_fine ~ alpha^2/n^2 scale (stated as the scale law in plain terms).

## Word floor >= 6000 (target 6,100-6,800).
