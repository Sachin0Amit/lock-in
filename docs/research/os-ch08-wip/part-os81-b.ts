import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.1, part b — The Hierarchy and the Shell Lever ====================
// Figure builders: THE DOT-DOT WALK (climbing toward the root) + THE PERMISSIONS TRIO (r=4 w=2 x=1) — both used in this part.

function os81DotDotWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The dot-dot walk from /home/ash/bin: the chain root, home, ash, bin drawn left to right as a three-deep path, with three amber arcs climbing back above it — one dot-dot lands at /home/ash, two land at /home, three land at the root. A badge under the root notes that a fourth dot-dot stays at the root. A ledger walks each step of the climb, and the rule band states: dot-dot at the root stays the root — the walk is total, no failure, no escape above the tree." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os81dA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
    <marker id="os81dG" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a"/>
    </marker>
  </defs>
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE DOT-DOT WALK — CLIMBING TOWARD THE ROOT</text>

  <path d="M 680 96 Q 592 40 505 96" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81dA)"/>
  <rect x="522" y="40" width="140" height="20" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="592" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${F}>.. once → /home/ash</text>

  <path d="M 505 96 Q 377 30 250 96" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81dA)"/>
  <rect x="307" y="22" width="140" height="20" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="377" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${F}>.. twice → /home</text>

  <path d="M 250 96 Q 162 22 85 96" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81dA)"/>
  <rect x="92" y="10" width="120" height="20" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="152" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706" ${F}>.. thrice → /</text>

  <rect x="40" y="96" width="90" height="44" rx="8" fill="#16a34a"/>
  <text x="85" y="123" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff" ${F}>/</text>
  <line x1="130" y1="118" x2="248" y2="118" stroke="#16a34a" stroke-width="1.6" marker-end="url(#os81dG)"/>
  <rect x="250" y="96" width="110" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="305" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>home</text>
  <line x1="360" y1="118" x2="448" y2="118" stroke="#16a34a" stroke-width="1.6" marker-end="url(#os81dG)"/>
  <rect x="450" y="96" width="110" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="505" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>ash</text>
  <line x1="560" y1="118" x2="628" y2="118" stroke="#16a34a" stroke-width="1.6" marker-end="url(#os81dG)"/>
  <rect x="630" y="96" width="100" height="44" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="680" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo} ${F}>bin</text>
  <text x="380" y="160" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>the three-deep path: home · ash · bin — each box the child of the one to its left</text>

  <line x1="85" y1="140" x2="85" y2="152" stroke="#ea580c" stroke-width="1.4"/>
  <rect x="25" y="152" width="120" height="22" rx="11" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="85" y="167" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c" ${F}>.. again: stays /</text>

  <rect x="26" y="190" width="708" height="168" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${F}>THE CLIMB, STEP BY STEP — from /home/ash/bin</text>
  <text x="380" y="234" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>start: /home/ash/bin — three names deep (home · ash · bin)</text>
  <text x="380" y="256" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>.. once → /home/ash (bin’s parent)</text>
  <text x="380" y="278" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>.. twice → /home (ash’s parent)</text>
  <text x="380" y="300" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>.. three times → / (home’s parent — the root)</text>
  <text x="380" y="322" text-anchor="middle" font-size="10.5" font-weight="700" fill="#65a30d" ${F}>a fourth .. stays at / — the root is its own parent</text>

  <rect x="26" y="370" width="708" height="44" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="388" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>THE RULE — .. at the root stays the root</text>
  <text x="380" y="404" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the walk is total: every climb ends at / and rests there — no failure, no escape above the tree</text>
</svg>`
}

function os81PermissionsTrioSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cellX = [104, 150, 196, 250, 296, 342, 396, 442, 488]
  const modeRow = (y: number, digits: string, cells: string[], triplet: string, use: string) => {
    const cellSvg = cells
      .map((ch, i) => `<rect x="${cellX[i]}" y="${y + 8}" width="42" height="40" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="${cellX[i] + 21}" y="${y + 34}" text-anchor="middle" font-size="13" font-weight="700" fill="${ch === '-' ? '#65a30d' : '#166534'}" ${halo} ${F}>${ch}</text>`)
      .join('\n  ')
    return `<rect x="36" y="${y + 8}" width="56" height="40" rx="6" fill="#16a34a"/>
  <text x="64" y="${y + 34}" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff" ${F}>${digits}</text>
  ${cellSvg}
  <text x="640" y="${y + 26}" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo} ${F}>${triplet}</text>
  <text x="640" y="${y + 44}" text-anchor="middle" font-size="10" fill="#0f766e" ${F}>${use}</text>`
  }
  return `<svg viewBox="0 0 760 510" role="img" aria-label="The permissions trio: three class columns — user the owner, group, other everyone else — each with r, w, x slots priced 4, 2, 1. Three pinned modes expanded row by row: 755 equals rwx r-x r-x, for directories and programs; 644 equals rw- r-- r--, the everyday file; 700 equals rwx with dashes for group and other, the private directory. A price band gives 7 is 4+2+1, 6 is 4+2, 5 is 4+1, 4 is 4, 0 is 0; a walk band: on a 644 file the other class reads only, group reads only, the owner reads and writes; and a command band: chmod 644 sets all nine bits at once." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE PERMISSIONS TRIO — r = 4 · w = 2 · x = 1 PER CLASS</text>

  <text x="64" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>the mode</text>
  <text x="171" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>user — the owner</text>
  <text x="317" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>group</text>
  <text x="463" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>other — everyone</text>
  <text x="640" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e" ${F}>read aloud</text>

  ${modeRow(60, '755', ['r', 'w', 'x', 'r', '-', 'x', 'r', '-', 'x'], 'rwxr-xr-x', 'directories and programs')}
  ${modeRow(132, '644', ['r', 'w', '-', 'r', '-', '-', 'r', '-', '-'], 'rw-r--r--', 'the everyday file')}
  ${modeRow(204, '700', ['r', 'w', 'x', '-', '-', '-', '-', '-', '-'], 'rwx------', 'the private directory')}

  <rect x="36" y="276" width="688" height="72" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
  <text x="380" y="296" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>THE PRICE — one digit per class, classes left to right: user · group · other</text>
  <text x="380" y="316" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>r = 4 · w = 2 · x = 1 → 7 = rwx (4+2+1) · 6 = rw- (4+2) · 5 = r-x (4+1) · 4 = r-- · 0 = ---</text>
  <text x="380" y="334" text-anchor="middle" font-size="10" fill="#65a30d" ${F}>price each triplet, then read the three digits left to right — that is the whole octal mode</text>

  <rect x="36" y="360" width="688" height="86" rx="10" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
  <text x="380" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo} ${F}>THE 644 WALK — who may do what to the everyday file</text>
  <text x="380" y="400" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the other class holds r-- → READ ONLY — anyone may read the file, and nobody else may change a byte</text>
  <text x="380" y="418" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the group class holds r-- → read only — the same deal as the world</text>
  <text x="380" y="436" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>the owner holds rw- → read AND write — the only class that may change the file</text>

  <rect x="36" y="458" width="688" height="44" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="476" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>THE COMMAND — chmod 644 file: the absolute form sets all nine bits at once</text>
  <text x="380" y="492" text-anchor="middle" font-size="10" fill="#166534" ${F}>chmod 755 for directories and programs · chmod 700 for the private directory — the three you will actually type</text>
</svg>`
}

export const blocks81b: Block[] = [
  { kind: 'heading', text: 'The Dot-Dot Walk: Climbing Toward the Root' },
  {
    kind: 'para',
    text: 'The single-tree section left the two special names half-told; cash them now. The dot names the current entry. The dot-dot names the parent. Both are ordinary names to the resolver — a path may contain them anywhere, and the walk simply honours them: . means stay here, .. means go up one. Their natural habitat is the relative path, resolved from the current working directory rather than from the root. And their most instructive use is the climb: applying .. repeatedly to walk a deep path back up toward the top of the tree.',
  },
  {
    kind: 'para',
    text: 'Our own walker, ash, keeps personal programs in a private bin directory — /home/ash/bin — a classic arrangement: a personal tools directory under the home, three levels deep. Watch the climb from there, because the pins walk it and so will you. One .. lands at /home/ash, because ash is bin’s parent. A second .. lands at /home, because home is ash’s parent. A third .. lands at / — the root — because the root is home’s parent. And a fourth .. lands at / again: at the root, the dot-dot stays the root. Three names, three hops, and then the walk rests — that rest is the rule, not a special case, and it is what makes the tree total.',
  },
  {
    kind: 'figure',
    caption: 'The dot-dot walk from /home/ash/bin. The chain root → home → ash → bin drawn as a three-deep path, with three amber arcs climbing back above it: .. once lands at /home/ash, .. twice at /home, .. three times at / — and the badge under the root marks the fourth .. staying where it is. The ledger walks each step, and the rule band states the point of the design: .. at the root stays the root, so the walk is total — no failure, no escape above the tree.',
    svg: os81DotDotWalkSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Climb the dot-dots from /home/ash/bin.',
    steps: [
      'Take the start: /home/ash/bin — three names below the root (home, then ash, then bin), a personal tools directory under ash’s home.',
      'So, the first .. : bin’s parent is ash, and the walk lands at /home/ash.',
      'Now the second: ash’s parent is home, and the walk lands at /home — two dot-dots, two levels up.',
      'Check the third: home’s parent is the root, and the walk lands at / — the climb is over: three names, three hops.',
      'Hence the rule with its edge case on the table: apply .. a fourth time and you stay at / — the root is its own parent — so the climb never fails and never escapes the tree.',
    ],
  },
  {
    kind: 'para',
    text: 'The rule deserves its box, because it is the tree’s quiet guarantee: every path, from any starting point, resolves. A namespace where .. above the root raised an error would turn half the generated paths in every script into landmines. A namespace where .. above the root climbed higher would make the tree a lie — there would be something above the root, and the root would not be the root. Unix chose the third way: the root is its own parent. Every chain of dot-dots terminates at the root in finitely many steps, and then rests there. The design price is one odd-looking clause; the design win is a resolver with no failure case at all.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The rooted-tree resolution rule',
    text: 'For every directory d in the single tree, .. names d’s parent; for the root /, .. names the root itself. Consequently every path resolves: absolute paths descend from the root, relative paths resolve from the current working directory, and any chain of dot-dots reaches the root in finitely many steps and stays there. The tree has one top, and it has no outside.',
  },
  {
    kind: 'para',
    text: 'The working directory itself is process state, not a fact about files: each process carries its own current working directory, and the cd command changes the shell’s. That clause is load-bearing, and it returns in the shell-lever section as a fork-and-exec question with a surprising answer — cd is a built-in, run by the shell itself, because a child process could never change its parent’s directory. For now, take the navigation census as banked: pwd prints the working directory; cd with no argument returns to your home directory; the tilde ~ is the abbreviation some programs accept for the home. And most daily work happens in relative paths, because you are usually already near what you need.',
  },
  {
    kind: 'para',
    text: 'The everyday grammar of relative paths is up-then-down, and the dot-dot is its up stroke. From /home/ash/bin, the path .. names /home/ash; ../.. names /home; ../../.. names the root. A sibling is one dot-dot plus a name: from /home/ash/bin, ../notes names the notes directory beside bin under /home/ash — up one level, then down into the sibling. Read such a path exactly as the resolver does, left to right, honouring each name in turn: up, then down, then arrive. There is no second parser and no shortcut — the same three-line algorithm from the single-tree section runs every path you will ever type.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The dot’s other job: dot files',
    text: 'Do not confuse the dot-dot with the dot files — files and directories whose NAMES begin with a dot, like .bashrc or the .ssh directory. They are ordinary files with a naming convention: ls does not list them without the show-all option, and shell globs do not match them unless the pattern itself starts with a dot. The dot-dot is a name the resolver treats specially; the dot files are files the tools hide politely. Two different ideas wearing the same character — the examination enjoys the confusion, so keep it sorted.',
  },
  { kind: 'heading', text: 'The Permissions Trio: Pricing r, w, x' },
  {
    kind: 'para',
    text: 'The tree says where everything is; it says nothing about who may touch it. That is the mode — the first thing a long listing shows you. The leading character is the file’s type: a dash for a regular file, d for a directory. The nine characters after it are the permissions, read as three triplets, left to right: the user class (the file’s owner), the group class, and the other class — everyone else on the system, sometimes called the world. Three classes, three permissions each: r for read, w for write, x for execute. That is the entire vocabulary. Everything else in this section is arithmetic.',
  },
  {
    kind: 'para',
    text: 'The arithmetic — this lesson’s own, and the engine of a hundred examination items — prices each permission as a number: r = 4, w = 2, x = 1. Each class’s triplet prices to one digit by adding its bits; the three digits, left to right, are the octal mode. Full power rwx = 4 + 2 + 1 = 7. Read-and-write rw- = 4 + 2 = 6. Read-and-execute r-x = 4 + 1 = 5. Read-only r-- = 4. Nothing --- = 0. Price each class, read the digits left to right — user, group, other — and the mode is yours. The mechanism is small enough to deserve an equation and a figure, and it gets both.',
  },
  {
    kind: 'equation',
    latex: 'r=4,\\;\\; w=2,\\;\\; x=1 \\qquad 7=\\text{rwx}=4+2+1,\\;\\; 6=\\text{rw-}=4+2,\\;\\; 5=\\text{r-x}=4+1',
    note: 'Each class prices to one digit; the three digits read left to right — user, group, other. The equation is the whole of the chmod arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The permissions trio. The three classes left to right — user (the owner), group, other — each holding r, w, x cells priced 4, 2, 1. Three pinned modes expanded row by row: 755 = rwxr-xr-x (directories and programs), 644 = rw-r--r-- (the everyday file), 700 = rwx------ (the private directory). The price band gives the digit table; the walk band walks a 644 file — the other class READS ONLY, the group reads only, the owner reads and writes.',
    svg: os81PermissionsTrioSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Price three modes cold.',
    steps: [
      'Take the price table: r = 4, w = 2, x = 1 — one digit per class, classes read user, group, other, left to right.',
      'So, 755: the user digit 7 = 4+2+1 = rwx; the group digit 5 = 4+1 = r-x; the other digit 5 = r-x — rwxr-xr-x, the classic mode for directories and programs.',
      'Now, 644: 6 = 4+2 = rw-; 4 = r--; 4 = r-- — rw-r--r--, the everyday file: the owner writes, everyone reads.',
      'Take 700: 7 = rwx; 0 = ---; 0 = --- — rwx------, the private directory: the owner does everything, everyone else nothing.',
      'Check the reverse direction — read the triplet, price the digit: rw-r--r-- prices to 6, 4, 4 — that is, 644. The map runs both ways.',
      'Hence the cold skill: see the digits, write the triplets; see the triplets, write the digits. Nothing slower than counting on fingers survives contact with this table.',
    ],
  },
  {
    kind: 'formula',
    name: 'The three modes to know cold',
    latex: '755=\\text{rwx}\\,\\text{r-x}\\,\\text{r-x},\\quad 644=\\text{rw-}\\,\\text{r--}\\,\\text{r--},\\quad 700=\\text{rwx}\\,\\text{---}\\,\\text{---}',
    note: 'Directories and programs take 755; the everyday file takes 644; the private directory takes 700. Price each digit from r = 4, w = 2, x = 1.',
  },
  {
    kind: 'para',
    text: 'Now walk a mode the way the examination does — not what is 644 in letters, but what may each class DO. Take the 644 file. The other class holds r--: read only — anyone on the system may read the file, and nobody but the owner may change a byte of it. The group class holds the same r--: read only. The owner holds rw-: read and write. The question flips direction but never mechanism: price the triplet, then read off the powers. What can the other class do to a 644 file? Read only. What can the owner do? Read and write. Two one-line answers, and the entire reasoning is the digit 4 versus the digit 6.',
  },
  {
    kind: 'para',
    text: 'The command that writes the mode is chmod, and the form worth drilling is the absolute one: chmod 644 file sets all nine bits at once — an absolute change, as the manuals name it, because it specifies every class explicitly rather than adding to or subtracting from what is there. The symbolic form exists too — chmod go+r file grants read to group and other — and it is honest craft for small adjustments; but the digits are the examination currency, because they are one step from the triplets and one step back. The three modes this lesson prices are the three you will actually type: 755 for directories and programs, 644 for the everyday file, 700 for the private directory.',
  },
  {
    kind: 'para',
    text: 'One more honesty, because it is the classic mistake in the wild: directories have modes too, and their x does not mean run — it means enter. A readable directory can be listed; an executable directory can be entered, so that the files inside can be accessed by name; most real work needs both. The trap arrives with absolute modes: an administrator who prices a directory 644 strips its execute bit by accident — rw- lets you list the directory but never enter it, and every path through it fails. The rule of thumb the census suggests: directories keep the x — 755 when others may look, 700 when they may not. The same nine bits, read with a different verb.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three classic slips',
    text: 'First: reading the classes right to left. The mode reads user, group, other, left to right — always. Second: believing 644 lets others write. The other triplet of 644 is r--, read only; the owner’s 6 is the only write in the file. Third: stripping a directory’s x with an absolute mode — a 644 directory can be listed but not entered, and every path through it dies. Each slip is one misplaced digit; each is also a ready-made distractor in the examination’s hands.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the permissions arithmetic',
    text: 'The r = 4, w = 2, x = 1 table is a repeat mark of the first rank. Convert this mode to octal; convert this octal to letters; what may the other class do to this file — every one of those is a one-step item once the table is yours, and this section has walked each form at least once. Price 755, 644 and 700 cold before moving on: they are the three you will meet, and the three the paper expects you to meet.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'mode', def: 'a file’s permission setting — nine bits read as three triplets: user, group, other, left to right, each triplet holding some combination of r, w and x.' },
      { term: 'permission bit', def: 'one read, write or execute slot in the mode — so called because the underlying representation is a series of bits.' },
      { term: 'the three classes', def: 'user (the file’s owner), group (any user in the file’s group), and other (everyone else on the system — sometimes called the world).' },
    ],
  },
]
