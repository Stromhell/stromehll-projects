#!/bin/bash
# Re-render then remix louder. Usage: bash rr_remix.sh 0,2,4
cd "$(dirname "$0")"; bash rerender.sh $1 && nice -n 5 python3 remix.py $1
