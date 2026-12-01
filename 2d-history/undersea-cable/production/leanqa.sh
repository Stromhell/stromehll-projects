#!/bin/bash
cd /home/user/repo/2d-history/undersea-cable/production
for a in ${1:-0 1 2 3 4 5 6}; do
  python3 /mnt/project-files/system/qa/qa_lean.py acts/act$a/act$a.mp4 --kind act --no-qwen --out /tmp/claude-0/ucqa/act$a --script voice/act$a.txt > /tmp/claude-0/ucqa/act$a.log 2>&1
  echo "act$a qa rc $?"
done
echo LEANQA_DONE
