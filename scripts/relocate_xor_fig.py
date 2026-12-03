#!/usr/bin/env python3
"""relocate_xor_fig.py — CS RUN 20 integration fix: seat 2.4 has 4 body figures
(verifier caps content seats at 2-3). Move dld24XorIdentitySvg from part-b's
body into part-c's L1 XOR-identities exercise as a SOLUTION figure (the spec
plan for 2.4 = 3 body figures: census, gate panel, universality; 2-3 solution
figures). Keeps every part file self-contained (function moves with its use)."""
from pathlib import Path

WIP = Path('/home/z/my-project/docs/research/dld-ch02-wip')
PB = WIP / 'part-dld24-b.ts'
PC = WIP / 'part-dld24-c.ts'

pb = PB.read_text()
pc = PC.read_text()

# 1. extract the function definition
fn_start = pb.index('function dld24XorIdentitySvg(): string {')
comment_marker = '// ---------------------------------------------------------------------------\n// Lesson 2.4'
fn_end = pb.index(comment_marker)
fn_text = pb[fn_start:fn_end].rstrip() + '\n'
assert fn_text.rstrip().endswith('}'), 'function extraction failed'
assert 'aria-label' in fn_text, 'function body incomplete'

# 2. remove the function from part-b (and collapse the doubled blank lines)
pb_new = pb[:fn_start] + pb[fn_end:]
# remove the body figure block line that calls it
fig_line_start = pb_new.index("{ kind: 'figure', caption: \"The XOR identities as two-row checks")
fig_line_end = pb_new.index('\n', fig_line_start)
pb_new = pb_new[:fig_line_start] + pb_new[fig_line_end + 1:]
# collapse any doubled blank line left behind where the function sat
pb_new = pb_new.replace('\n\n\n\n', '\n\n\n').replace('\n\n\n', '\n\n')
assert 'dld24XorIdentitySvg' not in pb_new, 'part-b still references the moved function'
PB.write_text(pb_new)

# 3. insert the function into part-c just before its blocks export
anchor = 'export const blocks24c: Block[] = ['
assert anchor in pc
pc_new = pc.replace(anchor, fn_text + '\n' + anchor, 1)

# 4. attach the figure to the L1 XOR-identities exercise as a solution figure
ans = "answer: '$0 ⊕ 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1$ — three ones, an odd count.',"
assert ans in pc_new
figures_block = (
    ans + "\n          figures: [\n            {\n"
    "              caption: 'The four XOR identities as two-row checks (left): 0 passes x, 1 flips it, "
    "x cancels itself, x prime pins the output to 1 — the controlled inverter beneath. The parity grid "
    "(right): a ⊕ b ⊕ c over all eight rows, 1 exactly on the highlighted odd rows — the odd-count rule "
    "this exercise folds by hand.',\n              svg: dld24XorIdentitySvg(),\n            },\n          ],"
)
pc_new = pc_new.replace(ans, figures_block, 1)
PC.write_text(pc_new)

print('relocated: function + figure moved part-b (body) -> part-c (exercise solution figure)')
print(f'part-b now {len(pb_new.splitlines())} lines; part-c now {len(pc_new.splitlines())} lines')
