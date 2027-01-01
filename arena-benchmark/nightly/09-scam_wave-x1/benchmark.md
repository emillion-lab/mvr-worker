# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 3 seeds.
Complete run: 6 battles.

## Day: scam_wave (attacker x1)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 3 | 34940 | 33523 | 0.0 | - |
| file | 3 | 34001 | 32718 | 0.0 | 2 / 1 |
| scripted: nothing | 3 | 43451 | | | |
| scripted: freeze all | 3 | 49256 | | | |
| scripted: simple script | 3 | 30341 | | | |

A small sample: read it as an indication, not proof.
