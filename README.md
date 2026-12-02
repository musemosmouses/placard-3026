# Placard from 3026

[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/musemosmouses/placard-3026/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/musemosmouses/placard-3026/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

My entry for [Placard from 3026: Explain a 2026 Household Object to Future Archaeologists](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) on [make.fun](https://make.fun/r/w3zshnah) — one museum wall card from the year 3026, one sentence, explaining a 2026 toaster to future archaeologists, in the flat official voice of a real curatorial label.

> A slotted box that browned bread on a dial numbered one to six, though three left it pale and four set off the smoke alarm.

(123 characters, one sentence, under the 280-character gate.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the placard as a fixed string, checks it is within the
1–280 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
- make.fun referral: https://make.fun/r/w3zshnah
