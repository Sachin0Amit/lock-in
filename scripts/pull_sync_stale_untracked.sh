#!/bin/bash
# Fire 27 STEP-0 helper: remove stale untracked files that collide with paths
# existing on origin/main, backing up any whose content differs from remote.
set -u
cd /home/z/my-project
REMOTE=origin/main

git ls-tree -r "$REMOTE" --name-only | sort > /tmp/remote_paths.txt
git ls-files --others -z | xargs -0 -n1 echo | sort > /tmp/local_untracked.txt

comm -12 /tmp/local_untracked.txt /tmp/remote_paths.txt > /tmp/to_clear.txt
echo "colliding untracked files: $(wc -l < /tmp/to_clear.txt)"

same=0; diffn=0
while IFS= read -r f; do
  [ -f "$f" ] || continue
  if git show "$REMOTE:$f" 2>/dev/null | diff -q - "$f" >/dev/null 2>&1; then
    rm -f "$f"; same=$((same+1))
  else
    mkdir -p "/tmp/pull-backup/$(dirname "$f")"
    cp "$f" "/tmp/pull-backup/$f"
    rm -f "$f"; diffn=$((diffn+1))
  fi
done < /tmp/to_clear.txt
echo "removed identical: $same ; removed DIFFERENT (backed up): $diffn"
find docs/research src public -type d -empty -delete 2>/dev/null
echo "done"
