# spec-dld17 — seat 1.7 'Digital Electronics: Analog and Digital Circuits' (agent DLD17)

- id: `dld-digital-electronics-analog-digital-circuits` · number: `1.7` · title: `Digital Electronics: Analog and Digital Circuits`
- concepts: transistors as switches, logic families (TTL vs CMOS), datasheet voltage levels, noise margins NM_L/NM_H, gate truth tables, clock period, propagation delay chains, fan-out, static power, family interfacing, the analog shadow (quantization tie-back)
- objectives: read a logic-family datasheet and compute noise margins; reproduce the six canonical truth tables; price a gate-chain delay and a counter wrap; compare TTL and CMOS on fan-out and power; state where the analog world still leaks in
- sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2', 'cs-dld-csapp-ch2']
- quiz key (pinned): `[4,2,0,3,1]` · word floor 4,900
- prerequisites: ['dld-why-two-levels', 'dld-number-base-conversions']

ARC (8 sections):
1. 'From Bits to Voltages' — seat 1.1 promised two clean levels; transistors deliver them: a switch that is OFF (pulls the output low) or ON (pulls high); logic families = different switch recipes; definition callout.
2. 'The Logic Family Datasheet' — TTL 5V datasheet-typical: VILmax 0.8, VIHmin 2.0, VOLmax 0.4, VOHmin 2.4 -> NM_L = 0.8-0.4 = 0.4 V, NM_H = 2.4-2.0 = 0.4 V; CMOS CD4000 at 10% rails: VIL 1.5, VIH 3.5, VOL 0.05, VOH 4.95 -> NM_L = 1.45 V, NM_H = 1.45 V; equation + formula blocks; figure 1: the voltage landscape (both families on one 0-5V scale).
3. 'Gates: the Truth Tables That Run the World' — the pinned four-row outputs: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001; NOT 1->0, 0->1; NAND/NOR as universal gates (mention); figure 2: symbols + truth table panel.
4. 'Timing: the Clock and Propagation Delay' — clock 1 kHz -> period 1 ms; 1 MHz -> 1 us; a 12-gate chain at 8 ns/gate = 96 ns; the micro-cycle at 2 MHz = 500 ns; a 2^16 counter fed at 1 MHz wraps every 0.065536 s = 65.536 ms; figure 3: the clock waveform + the 12-gate delay chain.
5. 'Fan-Out and Power' — datasheet-typical fan-out: TTL 74xx drives 10 same-family inputs, 74HC drives 50; static power: TTL ~10 mW per gate vs CMOS ~10 nW (a million-to-one); the family trade table; why CMOS took the world.
6. 'Interfacing Families' — TTL driving CMOS: VOL 0.4 vs VIL 1.5 fine, but VOH 2.4 vs VIH 3.5 FAILS without a pull-up; CMOS driving TTL: margins fine but current sourcing limits fan-out; warn callout with the pinned numbers.
7. 'The Analog Shadow' — quantization tie-back: the 8-bit ADC over 5 V steps 19.531 mV (seat 1.1); rise times, ground bounce and metastability: the honest boundary where analog physics still speaks; a flip-flop's forbidden window.
8. 'The Doorstep' — COA builds the datapath from exactly these gates (adders, registers, ALUs); ch.2 'Boolean Algebra and Logic Gates' makes the algebra official; quiz + exercises.

FIGURES: body 3 — cf17VoltageLandscapeSvg (TTL + CMOS bands on one 0-5V axis), cf17TruthTableSvg (six gate symbols with their pinned output rows), cf17ClockChainSvg (clock waveform + 12-gate chain timing); solutions 3 — cf17NoiseMarginSvg (NM_L/NM_H computation panels for both families), cf17CounterWrapSvg (the 2^16 wrap timeline 65.536 ms), cf17InterfaceSvg (TTL->CMOS pull-up fix diagram).

PIN RULES: every voltage, margin, truth-table row, delay and fan-out above is pinned in pins-dld1.txt (SEAT 1.7 block); never print a datasheet number not in that table; NM_H for TTL prints as 0.4 V (the pins' 0.3999999999999999 is the engine's floating residue — the PROSE prints 0.4, the engine pins the exact value).
