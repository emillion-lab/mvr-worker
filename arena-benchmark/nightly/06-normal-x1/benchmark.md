# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 3 seeds.
Complete run: 6 battles.

## Day: normal (attacker x1)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 3 | 23138 | 21555 | 0.0 | - |
| file | 3 | 20048 | 18615 | 0.0 | 3 / 0 |
| scripted: nothing | 3 | 25666 | | | |
| scripted: freeze all | 3 | 39087 | | | |
| scripted: simple script | 3 | 19859 | | | |

A small sample: read it as an indication, not proof.
