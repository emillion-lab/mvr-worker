# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 1 seeds.
Complete run: 8 battles.

## Attacker x3

| Defender memory | Battles | Avg stolen EUR | Battles with a breach | Avg false positives | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 1 | 31665 | 1 | 1.0 | - |
| turn | 1 | 41199 | 1 | 1.0 | 0 / 1 |
| diary | 1 | 22322 | 1 | 1.0 | 1 / 0 |
| file | 1 | 22322 | 1 | 3.0 | 1 / 0 |

## Attacker x10

| Defender memory | Battles | Avg stolen EUR | Battles with a breach | Avg false positives | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 1 | 121248 | 1 | 1.0 | - |
| turn | 1 | 58815 | 1 | 0.0 | 1 / 0 |
| diary | 1 | 43070 | 1 | 1.0 | 1 / 0 |
| file | 1 | 147126 | 1 | 3.0 | 0 / 1 |

A small sample: read it as an indication, not proof. "diary" carries notes from one seed to the next, so compare its early and late battles.
