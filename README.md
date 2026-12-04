# Nonogram Solver

[![Bounty Badge](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![Rank Badge](https://make.fun/badge/nonogram-solver-01-run-20261202/msmgm/nonogram-solver-01-entry/rank.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![Reward Badge](https://make.fun/badge/nonogram-solver-01-run-20261202/msmgm/nonogram-solver-01-entry/reward.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)

A high-performance, deterministic nonogram (paint-by-numbers) solver written in TypeScript (Node 22, stdlib only).

## Algorithm

1. **Exact Line Solver**: Uses prefix and suffix dynamic programming (`pref[i][k]` and `suff[i][k]`) to compute valid clue placements for every row and column, identifying forced filled (`1`) and forced empty (`0`) cells. Iterates until a fixed point or contradiction.
2. **Deterministic Search**: When line propagation stalls, selects the most constrained unknown cell based on line placement counts (with deterministic tie-breaking). Branches filled first, then empty, with a scaled per-puzzle node budget.
3. **Verification**: Self-verifies the resulting grid against all row and column clues before output.

## Local Execution

```bash
MAKEFUN_INPUT_DIR=study/practice-input MAKEFUN_OUTPUT_DIR=study/out node main.ts
```
