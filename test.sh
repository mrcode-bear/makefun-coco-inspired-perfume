#!/bin/sh
# Local test: run main.ts, then check /output/entry.txt against the gate.
set -eu
node main.ts
python3 -c "
import pathlib
t = pathlib.Path('/output/entry.txt').read_text(encoding='utf-8')
print('chars:', len(t))
print(t)
assert 1 <= len(t) <= 800, 'length out of gate range'
print('GATE PASS')
"
