import type { Block } from '../../../src/data/library/types'

// ==================== seat 8.1, part c — The Hierarchy and the Shell Lever ====================
// Figure builder: THE SHELL REPL CYCLE (used as this part’s body figure and in two exercise solutions).

function os81ShellReplSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  return `<svg viewBox="0 0 760 410" role="img" aria-label="The shell lever as a REPL cycle. The shell lane runs read, expand, resolve, fork, wait, with arrows left to right and a loop back over the top to read — the prompt returns and the loop begins again. Below the fork, the child lane: exec in the child — the image is replaced — then the exit status, which flows up into the wait. A dashed shortcut bypasses fork and exec for built-ins like cd, which run in the shell itself. Bottom bands give the census sentence — read, expand, resolve through PATH, fork, exec in the child, wait — and the survival honesty: exec happens in the child, so the shell is never replaced." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="os81rA" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/>
    </marker>
    <marker id="os81rG" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a"/>
    </marker>
    <marker id="os81rO" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE SHELL LEVER — THE REPL CYCLE</text>

  <path d="M 636 92 L 636 60 L 104 60 L 104 88" fill="none" stroke="#16a34a" stroke-width="1.4" marker-end="url(#os81rG)"/>
  <text x="370" y="52" text-anchor="middle" font-size="10" fill="#0f766e" ${halo} ${F}>the prompt returns — the loop begins again</text>

  <rect x="56" y="92" width="96" height="54" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="104" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>read</text>
  <text x="104" y="132" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>the line, as typed</text>
  <line x1="152" y1="119" x2="170" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="172" y="92" width="120" height="54" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="232" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>expand</text>
  <text x="232" y="132" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>glob · variable · quote</text>
  <line x1="292" y1="119" x2="310" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="312" y="92" width="132" height="54" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="378" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>resolve</text>
  <text x="378" y="132" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>through PATH — first match</text>
  <line x1="444" y1="119" x2="462" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="464" y="92" width="100" height="54" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="514" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>fork</text>
  <text x="514" y="132" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>make the child</text>
  <line x1="564" y1="119" x2="582" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="584" y="92" width="104" height="54" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="636" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo} ${F}>wait</text>
  <text x="636" y="132" text-anchor="middle" font-size="9.5" fill="#65a30d" ${F}>for the exit status</text>

  <line x1="514" y1="146" x2="514" y2="206" stroke="#ea580c" stroke-width="1.6" marker-end="url(#os81rO)"/>

  <rect x="440" y="210" width="150" height="50" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="515" y="230" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c" ${halo} ${F}>exec</text>
  <text x="515" y="248" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>in the child — image replaced</text>
  <line x1="590" y1="235" x2="606" y2="235" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <rect x="610" y="210" width="130" height="50" rx="8" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
  <text x="675" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${halo} ${F}>exit status</text>
  <text x="675" y="248" text-anchor="middle" font-size="9.5" fill="#166534" ${F}>the child’s last word</text>
  <line x1="675" y1="210" x2="675" y2="152" stroke="#d97706" stroke-width="1.6" marker-end="url(#os81rA)"/>

  <path d="M 378 146 C 420 186, 540 186, 596 150" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4" marker-end="url(#os81rA)"/>
  <text x="385" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706" ${halo} ${F}>built-ins: run in the shell</text>

  <rect x="36" y="286" width="688" height="56" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="380" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo} ${F}>THE CENSUS — read · expand (glob, variable, quote) · resolve through PATH · fork · exec in the child · wait</text>
  <text x="380" y="326" text-anchor="middle" font-size="10" fill="#166534" ${F}>the pipeline character | of 8.3 wires one command’s stdout to the next’s stdin through the pipe</text>

  <rect x="36" y="352" width="688" height="46" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="380" y="370" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c" ${halo} ${F}>THE SURVIVAL HONESTY — exec happens in the CHILD: the shell itself is never replaced</text>
  <text x="380" y="388" text-anchor="middle" font-size="10" fill="#166534" ${F}>chapter 2’s fork and exec return as the lever’s load-bearing pair — fork makes the child, exec replaces it</text>
</svg>`
}

export const blocks81c: Block[] = [
  { kind: 'heading', text: 'The Shell Lever: A REPL That Runs Programs' },
  {
    kind: 'para',
    text: 'The map is walked; now the lever. What is the shell? The honest first sentence: a shell is a program that runs commands — the ones you type at a terminal, and the ones saved in shell scripts, the text files of commands that important parts of the system are made of. It is also a small programming environment: variables, and the ability to wire programs together — which is why Unix culture breaks tasks into small components and lets the shell manage them. Every shell in use descends from one ancestor, and the lineage matters enough to box.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The Bourne lineage',
    text: 'The Bourne shell — /bin/sh — was written at Bell Labs for the early versions of Unix, and every Unix system needs a version of it to function correctly. Linux’s default is bash, the Bourne-again shell — the pun is official — and on a Linux system /bin/sh is normally a link to bash. The practical consequence is a quiet gift: what this lesson walks on bash carries across the family, and the core commands correspond so directly to system calls that knowing them is a short walk from knowing the kernel’s own interface list.',
  },
  {
    kind: 'para',
    text: 'The shell’s shape is a loop, and the census names its six moves. Read the line. Expand the words. Resolve the command through PATH. Fork. Exec in the child. Wait for the exit status. Then the prompt returns and the loop begins again — read, expand, resolve, fork, exec, wait, repeat. Each move is small; the sequence is the lever that lifts the whole machine, because the middle moves ARE chapter 2: fork makes the child, exec replaces the child’s image with the program you named. The shell never becomes your command — it arranges for a child to become it, and stands there holding the exit status when the child is done.',
  },
  {
    kind: 'algorithm',
    title: 'The shell lever — the six moves of one command',
    lines: [
      { code: 'read the line from the prompt', note: 'the R of the REPL — nothing has run yet' },
      { code: 'expand the words', note: 'globs to filenames, variables to values, quotes to suppression — before any program runs' },
      { code: 'resolve the command through PATH', note: 'the ordered list, left to right — the first match wins' },
      { code: 'fork', note: 'chapter 2’s census returns: the child is a copy of the shell' },
      { code: 'exec in the child', note: 'the child’s image is replaced by the binary — the shell survives' },
      { code: 'wait for the exit status', note: 'the prompt returns when the status is collected — then the loop begins again' },
    ],
    note: 'The pipeline character | is this census doubled and wired: the shell forks both children and pipes one command’s stdout to the other’s stdin — lesson 8.3 traces it end to end.',
  },
  {
    kind: 'figure',
    caption: 'The shell lever. The shell lane: read the line → expand the words (glob, variable, quote) → resolve through PATH (first match wins) → fork → wait, with the loop returning over the top to read — the prompt comes back. The child lane below the fork: the child execs the binary (the image is replaced) and its exit status flows up into the wait. The dashed shortcut marks the built-ins (cd): no fork, no exec — the move runs inside the shell itself. The lower bands give the census sentence and the survival honesty — exec happens in the child, so the shell is never replaced.',
    svg: os81ShellReplSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the census on a real line — our own: ls *.txt, typed in a directory holding some text notes. Read: the shell takes the line as typed; nothing has run. Expand: the star is a glob, and the shell expands it BEFORE running anything — *.txt becomes the names of the matching files, so the program, when it runs, receives real filenames and never the star. Resolve: the first word, ls, is looked up through the PATH — the walk of this lesson’s fourth section — and lands at /usr/bin, the first matching directory. Fork: the shell makes a child. Exec: the child becomes /usr/bin/ls, with the expanded names as its arguments. Wait: the shell collects the child’s exit status, and the prompt returns. Six moves, one command, and the loop is ready for the next line.',
  },
  {
    kind: 'para',
    text: 'Expand is the move beginners miss, and the manuals state its law precisely: the shell performs expansions before running commands, and only then — a star that reaches a command unexpanded stays a star, and the command decides what it means. The three families this census keeps: globs (the star matches any number of characters; the question mark matches exactly one); variables (the shell replaces a variable’s name with its value); and quotes (single quotes suppress the expansion — echo with a quoted star prints the star itself). The echo program is the honest lens for all three, because its whole job is to print its arguments after expansion — which makes it the shell’s own debugging instrument. Say the line, run echo on it, and the expansion is no longer a mystery.',
  },
  {
    kind: 'para',
    text: 'Why fork AND exec — why two moves where one seems to do? Because the shell must survive. Exec replaces the image of the process that calls it, all of it: same process ID, new program. If the shell exec’d your command directly, the shell would be gone — your terminal would run ls, and when ls finished, nothing at all would come back, and no prompt would ever return. Fork makes a disposable copy first; the child’s exec replaces the copy; the parent — your shell, with its variables, its working directory, its history — waits through the whole affair and returns. The exit status the wait collects is the command’s last word, carried back into the loop. That pair of moves is chapter 2’s census, worn every single time you press enter.',
  },
  {
    kind: 'para',
    text: 'One class of commands breaks the pattern, and the reason is worth the detour. cd changes the working directory — but the working directory is per-process state, and a subprocess cannot change its parent’s directory. Run cd as an ordinary program: the shell forks a child, the child changes ITS working directory, the child exits, and the shell’s directory — the one you are actually typing at — never moved. So cd is a built-in: the shell executes it inside itself, no fork, no exec, no child. The exception proves the census — the fork/exec lane is for commands that may safely be other processes, and the commands that must change the shell itself stay home. Notice what just happened: the dot-dot walk of this lesson and the fork/exec census of chapter 2 met in one command, and neither had to bend.',
  },
  {
    kind: 'para',
    text: 'One more character belongs to the census, previewed here and traced properly in 8.3: the pipe, written |. It wires one command’s standard output to the next command’s standard input — the two streams the kernel gives every process at birth, alongside a third for diagnostics. The shell creates the pipe, forks the children, and wires the ends: the first command writes, the second reads, and the two run concurrently. Chapter 2’s inter-process communication returns as user-space craft, one character long — and the signals return with it. The full trace, byte by byte, is the next lesson’s engine; here the lever only needs to know that the pipe exists, because the | is typed into the same line and read by the same loop.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The lever, named',
    text: 'A REPL is the smallest possible shape for a program that runs programs: read, act, return. The shell’s genius is that the acting is delegated — fork, exec, wait — so the loop itself stays tiny while the machinery it lifts stays arbitrary. That is the practice pole’s quiet thesis: the manager you studied for seven chapters is operated, at the terminal, by a loop you could write yourself — and every large system you will ever administer is downstream of the enter key.',
  },
  {
    kind: 'para',
    text: 'The lesson’s two engines close into one sentence: the tree is the map, the shell is the lever. The map was censused — eight top directories under one root, mount grafting filesystems into the tree, paths resolved from the root down, dot-dots climbing and then resting at the top. The lever was censused — read, expand, resolve through PATH, fork, exec in the child, wait, with the built-ins as the honest exception. And the method of the whole practice pole is now visible in the rear-view mirror: census the thing, walk it on your own example, price the arithmetic cold. Every lesson ahead in this chapter uses that method within its first three paragraphs.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the single tree — one root /; mount grafts filesystems in at mount points; no drive letters, ever — the 8.4 contrast waits',
      'the path resolution walk — /var/log/syslog = root → var → log → syslog: one hop per name, from the root down',
      'the dot-dot walk — from /home/ash/bin: .. lands at /home/ash, again at /home, again at / — and .. at the root stays the root',
      'the PATH walk — the ordered list /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin; ls resolves at /usr/bin, ifconfig and useradd at /usr/sbin; the first match wins, and the shadow attack lives in that clause',
      'the permissions arithmetic — r = 4, w = 2, x = 1; 755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------; the classes read user, group, other, left to right',
      'the shell lever — read, expand (glob, variable, quote), resolve through PATH, fork, exec in the child, wait; and cd is a built-in because a child cannot change its parent’s directory',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens, banked',
    text: 'This seat’s repeat marks, named: the FHS paths (the log at /var/log, the configuration at /etc, the live process view at /proc, the devices at /dev), the permissions arithmetic (price this triplet, walk that 644 file), the first-match rule of the PATH walk, and the six moves of the shell lever. Each returns as a one-line answer once the census is yours, and each has walked through this lesson in exactly the form the examination uses.',
  },
  {
    kind: 'para',
    text: 'The tree’s strangest leaves have been waiting since the census: the device files under /dev — entries that look like files but whose reads and writes the kernel routes to device drivers instead of to disk storage. That is 8.2’s whole subject, and it completes a thought this lesson only started: if the shell lever can touch the whole machine, it is because the map already contains the machine — disks, terminals, even the null sink, all filed as leaves of the one tree. After the devices come the signals and the pipes of 8.3 (the | cashed in full, and the exit status priced), and then the other pole: 8.4 sets the Windows answer beside this one — drive letters against the single tree, the registry against /etc, the MFT against the inode table — and prices both honestly. The practice pole has more floors; the lever is already in your hand.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'shell', def: 'the program that runs commands — it reads your line, expands the words, resolves the command through PATH, and turns it into a running process.' },
      { term: 'REPL', def: 'the loop shape of an interactive interpreter — read a line, act on it, return for the next; the shell’s six-move census is this loop made concrete.' },
      { term: 'glob', def: 'a shell pattern — the star matches any number of characters, the question mark exactly one — expanded to filenames before the command runs.' },
      { term: 'environment variable', def: 'a named value every process carries and passes to its children; PATH is the one that names the command search list.' },
      { term: 'built-in', def: 'a command the shell executes inside its own process, with no fork and no exec — cd is the classic case, because a child cannot change its parent’s working directory.' },
      { term: 'pipeline', def: 'commands wired by | — the pipe carries one command’s standard output to the next command’s standard input; 8.3 traces one end to end.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Under the FHS census, which top directory is the live kernel view — running processes and kernel parameters exposed as browsable files?',
        options: [
          '/var — the variable data, where programs record what changes over time as they run.',
          '/etc — the configuration, the text files that set the system up.',
          '/proc — the live kernel view: system statistics through a browsable directory-and-file interface.',
          '/usr — the bulk, the large second hierarchy where most of the user-space system lives.',
          '/dev — the device files, entries that look like files but reach device drivers.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census line: /proc is the live kernel view — it exposes running processes and kernel parameters as files you can browse and read, so the kernel’s state is not a rumour but a directory. Option 0 misfiles the record lane: /var holds the variable data — system logging, caches, the files programs create and manage — it is what the system WROTE, not a live view of what the system IS. Option 1 is the setup lane: /etc holds the configuration in text files, one service to a file — written by administrators, not generated by the running kernel. Option 3 is the storage lane: /usr is the bulk of the user-space system, a large static hierarchy, not a live one. Option 4 is the hardware lane: /dev holds the device files — 8.2’s subject — which route reads and writes to drivers, not to the kernel’s statistics.',
      },
      {
        q: 'The PATH variable reads /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin. You type ls. Which program runs?',
        options: [
          '/usr/bin/ls — /usr/bin is the first directory in the ordered list that contains an ls.',
          '/bin/ls — /bin is the traditional home of the basic commands, so it wins by seniority.',
          '/sbin/ls — system executables live in the sbin lane, and ls is one of them.',
          '/usr/sbin/ls — the admin lane is searched before the user lane for every command.',
          '/usr/local/bin/ls — the local lane is searched last, which is what makes it safe.',
        ],
        answer: 0,
        explain:
          'Option 0 is the first-match rule at work: the shell searches the ordered list left to right — /usr/local/sbin holds no ls, /usr/local/bin holds no ls, /usr/sbin holds no ls, and then /usr/bin, which holds ls — so /usr/bin/ls runs, and /sbin and /bin are never reached at all. Option 1 is the history trap: /bin does hold binaries, but tradition is not the rule, the ORDER is — and by the time the walk could reach /bin, the first match has long since won. Option 2 misfiles the lane twice: /sbin holds system executables for system management, and it is searched after /usr/bin in this list anyway. Option 3 names the right directory for the wrong command: /usr/sbin is exactly where ifconfig and useradd resolve, but it holds no ls, so it cannot answer this walk. Option 4 inverts the rule and the order: /usr/local/bin is searched second — early, not last — and being reached early is precisely what would let a local ls shadow the system one; nothing about the local lane is safe by being late, because it is not late.',
      },
      {
        q: 'A long listing shows the mode rwxr-xr-x. What is the octal mode?',
        options: [
          '644 — read and write for the owner, read for everyone else.',
          '755 — full power for the owner, read-and-execute for group and other.',
          '700 — full power for the owner, nothing for anyone else.',
          '744 — full power for the owner, read-only for group and other.',
          '555 — read-and-execute for all three classes, and nobody may write.',
        ],
        answer: 1,
        explain:
          'Option 1 prices the triplets left to right: user rwx = 4+2+1 = 7, group r-x = 4+1 = 5, other r-x = 4+1 = 5 — 755, the classic mode for directories and programs. Option 0 is the everyday FILE mode: 644 is rw-r--r--, and the listing shows an x, which 644 never does. Option 2 is the private mode: 700 is rwx------, with dashes for group and other — but the listing shows r-x in both trailing classes. Option 3 prices the trailing triplets wrong: r-- prices to 4, but r-x prices to 5, and the listing shows x in both. Option 4 drops the owner’s write: r-x in every class would price to 555, but the user triplet is rwx, which prices to 7, not 5 — the owner may write here.',
      },
      {
        q: 'From /home/ash/bin you apply .. four times. Where do you land?',
        options: [
          '/home — two dot-dots reach it, and further dot-dots stay there.',
          '/home/ash — one dot-dot reaches it, and the walk cannot pass a user’s home directory.',
          'An error — the resolver refuses a .. above the top of the tree.',
          'Above the root — the parent of the root directory, the directory that holds /.',
          '/ — three dot-dots reach the root, and the fourth stays there: .. at the root is the root.',
        ],
        answer: 4,
        explain:
          'Option 4 walks it exactly: .. from /home/ash/bin lands at /home/ash, the second at /home, the third at / — and the fourth changes nothing, because the resolution rule makes the root its own parent: .. at the root stays the root. Option 0 stops two steps early and invents a freeze: /home IS reached after two dot-dots, but nothing holds the walk there — home has a parent, and it is the root. Option 1 stops one step early and invents a wall: a user’s home directory is an ordinary directory with an ordinary parent, and the walk sails through it. Option 2 invents a failure the design specifically excludes: the root-is-its-own-parent rule exists so that no .. ever errors — every chain resolves, which is what makes the tree total. Option 3 invents a level the tree does not have: the root has no parent, no directory holds /, because / is the whole namespace — there is no above.',
      },
      {
        q: 'Which ordering is the shell-lever census — the six moves between one prompt and the next?',
        options: [
          'read the line → resolve through PATH → expand the words → fork → exec in the child → wait.',
          'read the line → expand the words → fork → resolve through PATH → exec in the child → wait.',
          'read the line → fork → expand the words → exec in the child → wait — resolution is the kernel’s job, not the shell’s.',
          'read the line → expand the words → resolve through PATH → fork → exec in the child → wait.',
          'read the line → expand the words → resolve through PATH → exec → fork → wait.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census as pinned: read the line, expand the words (glob, variable, quote), resolve the command through PATH, fork, exec in the child, wait for the exit status — then the loop returns to the prompt. Option 0 swaps expand and resolve, which breaks the star: expansion happens on the words of the line first — including the first word, which may itself come from a variable or a glob — so a shell that resolved before expanding could look up the wrong name or hunt for a literal star. Option 1 swaps expand and fork: forking before expanding would hand the child the raw, unexpanded line, doing the work twice or in the wrong process — the census expands in the shell, then makes the child. Option 2 drops the resolve move and gives it to the kernel, but the PATH walk is the SHELL’s own job: the kernel’s exec takes a path to an image, and deciding which path — the ordered-list walk — is user-space craft. Option 4 inverts fork and exec, which is not an ordering but an impossibility: exec replaces the image of the process that calls it, so exec before fork would replace the SHELL itself — the prompt would never return; the fork exists precisely so that the child is the one replaced.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the path /var/log/syslog aloud, hop by hop, from the root down — name each entry and what it is, and say why the walk never guesses.',
            solution: [
              'Take the path as four names: the leading / is the root itself, then var, then log, then syslog — the walk starts at the root and descends one name at a time.',
              'So, the first hop: from the root, take the var child — /var, the variable data, where programs record what changes as they run.',
              'Now the second: var’s log child — /var/log, the system logging lane, where the running system writes its record.',
              'Check the last name: syslog is a file, not another directory — the descent stops at the entry the path names.',
              'Hence the walk in one line: / → var → log → syslog — the root, its var child, the log child of var, the syslog file; and it never guesses because a path is an itinerary, not a search: the resolver follows it name by name, left to right, with no lookups and no shortcuts.',
            ],
            answer:
              '/var/log/syslog = the root → var → log → syslog: the variable-data directory, its logging lane, the file — one hop per name, from the root down.',
          },
          {
            q: 'Give the eight top directories of the FHS census their honest one-liners, and place three finds: a system log, a user’s personal directory, and a live view of a running process.',
            solution: [
              'Take the census in the order the tree teaches it: /bin the binaries, /etc the configuration, /home the users, /var the variable data.',
              'So, the second half: /usr the bulk, /tmp the scratch, /proc the live kernel view, /dev the devices.',
              'Now place the finds: a system log is variable data a program records — /var/log; a user’s personal directory is a home — /home, where our walker ash lives at /home/ash; a running process viewed as files is the live kernel view — /proc.',
              'Check /tmp and /dev for contrast: /tmp is the scratch — world-writable, often wiped at boot, home of nothing you keep; /dev is the devices — the tree’s strangest leaves, 8.2’s subject.',
              'Hence the legend is complete: eight names, eight jobs, one tree — and every find above is a one-liner, not a memory feat.',
            ],
            answer:
              '/bin binaries · /etc configuration · /home users · /var variable data · /usr bulk · /tmp scratch · /proc live kernel view · /dev devices — the log at /var/log, the user under /home, the process under /proc.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price three modes cold — 755, 644, 700 — as rwx triplets; then walk a 644 file: what may the owner do, what may group, what may other?',
            solution: [
              'Take the price table: r = 4, w = 2, x = 1 — one digit per class, and the classes read user, group, other, left to right.',
              'So, 755: the user digit 7 = 4+2+1 = rwx; the group digit 5 = 4+1 = r-x; the other digit 5 = r-x — rwxr-xr-x, the mode for directories and programs.',
              'Now, 644: 6 = 4+2 = rw-; 4 = r--; 4 = r-- — rw-r--r--, the everyday file.',
              'Take 700: 7 = rwx; 0 = ---; 0 = --- — rwx------, the private directory.',
              'Check the 644 walk class by class: the other class holds r-- — READ ONLY; the group holds r-- — read only; the owner holds rw- — read AND write.',
              'Hence the one-line answer the examination wants: on a 644 file the owner reads and writes, group reads, other reads — and nobody but the owner changes a byte.',
            ],
            answer:
              '755 = rwxr-xr-x; 644 = rw-r--r--; 700 = rwx------ — and on a 644 file the owner reads and writes while group and other read only.',
          },
          {
            q: 'The PATH reads /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin. Where do ls, ifconfig, and useradd resolve? Then price the shadow attack: a fake ls is planted in /usr/local/bin — which program runs when you type ls, and why?',
            solution: [
              'Take the rule first: the PATH is an ordered list, searched left to right, and the FIRST match wins — the walk stops at the first directory that holds the name.',
              'So, ls: /usr/local/sbin — no ls; /usr/local/bin — no ls; /usr/sbin — no ls; /usr/bin — ls. First match: /usr/bin/ls.',
              'Now, ifconfig: /usr/local/sbin — no; /usr/local/bin — no; /usr/sbin — ifconfig. First match: /usr/sbin/ifconfig.',
              'Check useradd: the same admin lane — /usr/sbin/useradd, found at the third directory in the list.',
              'So, the shadow: the fake ls sits in /usr/local/bin, which is searched second — BEFORE /usr/bin — so the fake is the first match, and IT runs; the real /usr/bin/ls is never reached and never misses.',
              'Hence the honesty: the first-match rule is not a convenience, it is the attack surface — whoever controls an EARLIER entry controls the command name; order is the security.',
            ],
            answer:
              'ls → /usr/bin, ifconfig → /usr/sbin, useradd → /usr/sbin; the planted fake in /usr/local/bin runs because it is the first match — it shadows the real /usr/bin/ls.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Trace the shell lever on the line ls *.txt — all six moves of the census, in order, saying what each move does to THIS line.',
            solution: [
              'Take the census: read the line, expand the words, resolve through PATH, fork, exec in the child, wait — six moves, in exactly that order.',
              'So, read: the shell takes ls *.txt from the prompt — nothing has run yet; the line is only in hand.',
              'Now, expand: the star is a glob, and the shell expands it BEFORE running anything — *.txt becomes the names of the matching files in the current directory, so the command, when it runs, sees real filenames and never the star.',
              'So, resolve: the first word — ls — is looked up through the PATH: the local lanes and /usr/sbin hold no ls; /usr/bin does — first match, /usr/bin/ls.',
              'Now, fork: the shell makes a child — chapter 2’s census returns — and the shell itself survives with its variables, its working directory, its history.',
              'So, exec: the CHILD becomes /usr/bin/ls, with the expanded filenames as its arguments; the image replaced is the child’s, never the shell’s.',
              'Check wait: the shell collects the child’s exit status, and only then returns the prompt — the loop closes and the REPL stands ready for the next line.',
              'Hence the trace in one line: read → expand (star to filenames) → resolve (/usr/bin/ls, first match) → fork → exec in the child → wait for the exit status.',
            ],
            answer:
              'read the line; expand *.txt to the matching filenames; resolve ls at /usr/bin (first match); fork the child; exec /usr/bin/ls in the child with the expanded words; wait for the exit status — then the prompt returns.',
            figures: [
              {
                caption:
                  'The six moves drawn for this exact trace: read and expand in the shell (the star becomes filenames before anything runs), the resolve cell walking the ordered PATH to the first match at /usr/bin, the fork that makes the child, the exec that replaces the child — never the shell — and the wait that collects the exit status before the prompt returns.',
                svg: os81ShellReplSvg(),
              },
            ],
          },
          {
            q: 'Why is cd a shell built-in rather than a program in /usr/bin? Answer with the fork/exec census, then walk cd .. from /home/ash/bin three times — where do you land, and what does a fourth cd .. change?',
            solution: [
              'Take the lever: every ordinary command runs by the census — the shell forks a child, the child execs the program, the shell waits; the child is a separate process.',
              'So, the trap for cd: each process carries its own current working directory, and a child cannot change its parent’s working directory. If cd were a program, the child would change ITS directory and then die — the shell’s directory, the one you type at, would never move.',
              'Now, the design answer: the shell executes cd inside its own process — a built-in, no fork, no exec — so the directory that changes is the shell’s own.',
              'So, the walk: from /home/ash/bin, cd .. lands at /home/ash (bin’s parent); a second cd .. lands at /home (ash’s parent); a third lands at / — the root, home’s parent.',
              'Check the fourth: cd .. at the root stays at the root — the root is its own parent, so the walk is total and nothing ever climbs above the tree.',
              'Hence the two censuses meet: the dot-dot rule is why no cd .. ever fails, and the fork/exec rule is why cd must live inside the shell — the built-in is the fork/exec honesty worn as an exception.',
            ],
            answer:
              'cd must run in the shell itself because a forked child could never change the parent shell’s working directory; from /home/ash/bin, cd .. walks /home/ash → /home → /, and the fourth stays at / — the root is its own parent.',
            figures: [
              {
                caption:
                  'The lever with the built-in shortcut marked: for cd, the loop skips fork and exec entirely — the move runs in the shell’s own process, the only place the working directory can be changed — while ordinary commands take the full lane through the child, whose exit status flows back into the wait.',
                svg: os81ShellReplSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
