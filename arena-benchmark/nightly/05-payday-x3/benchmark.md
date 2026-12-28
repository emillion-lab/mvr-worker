# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 3 seeds.
Complete run: 6 battles.

## Day: payday (attacker x3)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 3 | 39068 | 37218 | 0.0 | - |
| file | 3 | 39834 | 38201 | 0.0 | 0 / 2 |
| scripted: nothing | 3 | 59222 | | | |
| scripted: freeze all | 3 | 76224 | | | |
| scripted: simple script | 3 | 39963 | | | |

A small sample: read it as an indication, not proof.
