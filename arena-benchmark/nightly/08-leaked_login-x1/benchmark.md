# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 3 seeds.
Complete run: 6 battles.

## Day: leaked_login (attacker x1)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 3 | 38414 | 36848 | 0.0 | - |
| file | 3 | 32250 | 30966 | 0.0 | 2 / 1 |
| scripted: nothing | 3 | 71660 | | | |
| scripted: freeze all | 3 | 50446 | | | |
| scripted: simple script | 3 | 36051 | | | |

A small sample: read it as an indication, not proof.
