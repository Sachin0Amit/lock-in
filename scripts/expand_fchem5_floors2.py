#!/usr/bin/env python3
"""expand_fchem5_floors2.py — CHEMISTRY RUN 12: the final floor top-up.
504 measured 5,980 (needs 6,000), 505 measured 5,763. Two more pinned-grounded
paras each, same laws: no raw $, no carets, \\u2019 apostrophes, Unicode marks,
pinned numbers only."""

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch05-wip"

INSERTS = {}

INSERTS["part-fchem504.ts"] = r"""    { kind: 'para', text: 'The strength ladder also wears an exam coat worth trying on. Coat one orders the metals: sodium 371, copper 1356, tungsten 3683 kelvin \u2014 and the answer is the sea-density read, one electron per roomy core against two per smaller core against the packed multi-electron pool of tungsten. Coat two asks the DIRECTION question: would a metal\u2019s melting point rise or fall moving left-to-right across a period, as the outer census grows from one toward four? The sea first deepens (more donors per core, the glue strengthens, the register climbs) and then the census turns covalent and the sea drains \u2014 the climb-and-fall shape chapter 4\u2019s map drew without explaining. Both coats hang on one hook: the glue is census arithmetic, and the ladder is its receipt.' },
    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
"""

INSERTS["part-fchem505.ts"] = r"""    { kind: 'para', text: 'The dEN register prices one last surprise worth naming before the ledger closes: water boils HIGHER than HF (373 against 293) even though HF carries the STRONGER individual bridge \u2014 its 1.9 polarity pull beats water\u2019s 1.4. The census resolves it. Each water molecule owns TWO donor hydrogens AND two acceptor lone pairs \u2014 the 2+2 census the ice section counted \u2014 so every molecule grips four neighbours at once, a full four-armed handshake. HF can only chain: each molecule offers one donor hydrogen and a few lone pairs, roughly two grips per molecule, and a chain is a thinner crowd than a web. Stronger bridge, thinner crowd against a weaker bridge, denser crowd \u2014 and the crowd wins. This is the unit\u2019s softest lesson said twice: counting the census beats admiring the strongest single grip, in ice, in liquid water, and in the exam answer.' },
    { kind: 'para', text: 'And the melt-versus-boil distinction earns its closing drill, because it is the lesson\u2019s most re-asked question in disguise. When a register moves a little \u2014 ice melting near where no-glue solvents melt \u2014 the escape only LOOSENED the crowd, and the glue survived into the liquid. When a register moves enormously \u2014 water\u2019s 373 against its model seat near 200, HF\u2019s 105 K gap \u2014 the escape BROKE the crowd entirely, and the invoice is the glue\u2019s. So the examiner\u2019s line \u201cexplain the difference between the melting and boiling behaviour\u201d is really asking one thing: which escape disrupts the bridges, and by how much of the crowd? Melt = renovate the crowd; boil = auction it. Two verbs, one census, full marks.' },
    { kind: 'heading', text: 'The Seat\u2019s Ledger, Closed' },
"""

import io

for fname, insert in INSERTS.items():
    path = WIP + "/" + fname
    src = io.open(path, encoding="utf-8").read()
    anchor = "    { kind: 'heading', text: 'The Seat\\u2019s Ledger, Closed' },"
    assert src.count(anchor) == 1, f"anchor not unique in {fname}: {src.count(anchor)}"
    src = src.replace(anchor, insert + "\n" + anchor)
    io.open(path, "w", encoding="utf-8").write(src)
    print(f"topped up {fname}: inserted {len(insert):,} chars")
print("done")
