# SPEC seat C — qchem-the-wave-honesty (Quantum Chemistry ch.1, lesson 1.3)

EXAM-GAP LANE RUN 9, rotation slot 10. Pin register (GREEN 128/128): docs/research/qchem-ch01-wip/pin_check_qchem1.py
LAW: ENGINE WINS OVER PROSE. No number outside the register.

## Output files
1. PART: /home/z/my-project/docs/research/qchem-ch01-wip/part-qchemC.ts — exports `lessonQchemC: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch01-wip/v-qchemC.ts — ENGINE + PINS; final line
   exactly `qchemC TOTAL: N pass, M fail`; exit 1 on fail. Run: bun docs/research/qchem-ch01-wip/v-qchemC.ts

## STAGED SAVES mandatory.

## Lesson identity
- id: 'qchem-the-wave-honesty'; number: '1.3'; title: 'The Wave Honesty'
- prerequisites: ['qchem-bohrs-chemical-seed']
- concepts: de Broglie wavelength, matter wave, standing wave, Davisson-Germer experiment, electron diffraction,
  wave-particle duality, Bragg condition
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata']
- NO 'words' field.

## THE VOICE
Cengage rules. The story: de Broglie's 1924 thesis turns Bohr's ad-hoc quantization into a WAVE condition
(the standing-wave orbit), Davisson-Germer 1927 makes the electron's wavelength measurable, and the chemist's
bond becomes wave bookkeeping. Definitions formal; the de Broglie postulate stated symbolically then read.

## Numbers you MUST use (no others)
- lambda = h/(m v); electron shortcut: lambda(A) = 12.264/sqrt(V) (the textbook rounding 12.27 named honestly).
- The electron census: 10 V -> 3.8783 A; 50 V -> 1.7344 A; 54 V -> 1.6690 A; 100 V -> 1.2264 A (v = 5.9310e6 m/s,
  0.0198 c); 1000 V -> 0.3878 A; 10000 V -> 0.12264 A (the TEM ground).
- Proton at 100 eV: 2.8621 pm; the proton/electron lambda ratio = sqrt(me/mp) = 1/42.85 at equal KE.
- Macroscopic absurdity: 1 g ball at 1 m/s -> 6.626e-31 m; 1000-kg car at 30 m/s -> 2.2087e-38 m.
- Davisson-Germer: Ni (111) spacing d = 0.91 A; the Bragg side 2(0.91) sin 65deg = 1.6495 A vs the de Broglie side
  1.6690 A at 54 V — agreement within 1.2%; 12.27/sqrt(54) = 1.6697 (the rounding's own check).
- Standing-wave orbits: 2 pi r_n = n lambda_n with r_n = n^2 a0, v_n = alpha c/n — verified per n = 1, 2, 3
  (e.g. n=1: r_1 = 0.529 A, lambda_1 = 3.325 A; the pin register holds all three).
- The 54-V electron's wavelength spans 3.154 Bohr diameters — the atomic-scale honesty.
- Historical: de Broglie 1924 (the thesis defense, Coyne/Solvay context named honestly, no invented quotes);
  Davisson-Germer 1927 (the accident story told honestly: the nickel target's recrystallization after the flask
  explosion); G. P. Thomson 1927 (the foil rings); Stern 1932 (He atoms); the 1937 Nobel trio. Estermann-Stern
  named qualitatively.

## Figures (>= 4 body, builders qchemCFig1..N; slate census; helper prefix qchemC*)
  Fig1 lambda vs V — the 1/sqrt(V) curve with the six pinned census points marked.
  Fig2 The standing-wave orbits — n = 1, 2, 3 circles with whole numbers of wavelengths fitted on the circumference.
  Fig3 The Davisson-Germer geometry — the electron gun, the nickel crystal face, the detector at the pinned angle,
    with the Bragg-plane spacing d = 0.91 A named.
  Fig4 The absurdity ladder — electron (1.2 A at 100 V) vs the ball (6.6e-31 m) vs the car (2.2e-38 m) on a log axis
    with the honest 'no detector can see this' verdict.
Solution figures >= 3 rebuilt from each solution's own numbers.

## Quiz (kind:'quiz' BLOCK; pinned key [0,4,1,3,2])
Q themes: the lambda = h/p form; the 1/sqrt(V) law; the DG Bragg agreement; why macroscopic bodies show no diffraction;
the standing-wave reading of Bohr's quantization. Explains > 40 chars; no carets.

## Exercises (census 2/3/3/3/2/2; steps arrays; terminal answers)
Pinned answers include: lambda at 54 V = 1.6690 A; lambda at 10000 V = 12.264 pm; the proton's 2.862 pm at 100 eV;
the Bragg side 1.6495 A; the ball's 6.626e-31 m; the n=2 orbit circumference vs 2 lambda equality. >= 3 solution figures.

## Formula cards (>= 4, double-backslashed)
lambda = h/p; lambda(A) = 12.264/sqrt(V); 2 pi r_n = n lambda_n; Bragg n lambda = 2 d sin theta.

## Word floor >= 6000 (target 6,100-6,800).
