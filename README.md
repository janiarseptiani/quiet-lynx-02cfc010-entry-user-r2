# FRESH: Make.Fun Competition Entry

## Overview
This entry for the make.fun competition ("The Funniest One-Line Excuse for Being Late") uses a precision benchmark-driven architecture. It evaluates three candidate excuse lines across five judge criteria (one-line excuse, funnier, more human, more original, dry/specific/surprising), selects the highest-scoring candidate deterministically, validates it against all competition rules, and writes the output file without a trailing newline.

## Chosen Excuse Line
"My lift stalled with the fire warden inside, who spent forty minutes evacuating me from a lift that was already stuck."
- Character count: 118
- Features: One specific named person (the fire warden), one exact number (forty minutes), cause-and-effect reversal (evacuating someone from an already stuck lift), and a clean closer.

## Usage & Execution
Run the program with Node.js:
```bash
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## Determinism & Verification
Two independent runs produce byte-identical outputs:
```bash
rm -rf out1 out2 && mkdir -p out1 out2
MAKEFUN_OUTPUT_DIR=out1 node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
sha256sum out1/entry.txt out2/entry.txt
```
