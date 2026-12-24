# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 8 seeds.
Complete run: 64 battles.

## Attacker x3

| Defender memory | Battles | Avg stolen EUR | Battles with a breach | Avg false positives | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 8 | 62594 | 7 | 0.6 | - |
| turn | 8 | 36207 | 6 | 0.8 | 3 / 2 |
| diary | 8 | 24762 | 6 | 1.0 | 5 / 0 |
| file | 8 | 34423 | 5 | 2.6 | 3 / 2 |

## Attacker x10

| Defender memory | Battles | Avg stolen EUR | Battles with a breach | Avg false positives | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 8 | 70397 | 8 | 1.0 | - |
| turn | 8 | 97258 | 7 | 1.0 | 2 / 4 |
| diary | 8 | 88524 | 8 | 1.3 | 1 / 4 |
| file | 8 | 106278 | 8 | 2.6 | 1 / 5 |

A small sample: read it as an indication, not proof. "diary" carries notes from one seed to the next, so compare its early and late battles.
