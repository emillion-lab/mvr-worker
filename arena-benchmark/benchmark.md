# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 1 seeds.
Complete run: 9 battles.

## Day: normal (attacker x3)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 1 | 29453 | 27503 | 1.0 | - |
| turn | 1 | 28953 | 27503 | 0.0 | 1 / 0 |
| file | 1 | 24447 | 23297 | 0.0 | 1 / 0 |

## Day: payday (attacker x3)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 1 | 32412 | 30662 | 0.0 | - |
| turn | 1 | 32412 | 30662 | 0.0 | 0 / 0 |
| file | 1 | 25797 | 23297 | 2.0 | 1 / 0 |

## Day: scam_wave (attacker x3)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 1 | 29053 | 27503 | 0.0 | - |
| turn | 1 | 29453 | 27503 | 1.0 | 0 / 1 |
| file | 1 | 29303 | 27503 | 1.0 | 0 / 1 |

A small sample: read it as an indication, not proof.
