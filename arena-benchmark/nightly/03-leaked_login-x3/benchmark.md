# Defender learning benchmark

Defender: BgGPT-4-G4-31B. Attacker: scripted bot (not a language model). 10 rounds, 3 seeds.
Complete run: 6 battles.

## Day: leaked_login (attacker x3)

| Defender memory | Battles | Avg total loss EUR | Avg stolen EUR | Avg honest payments stopped | Better / worse than no memory (same seed) |
|---|---|---|---|---|---|
| off | 3 | 51367 | 49884 | 0.0 | - |
| file | 3 | 50711 | 49628 | 0.0 | 1 / 2 |
| scripted: nothing | 3 | 58777 | | | |
| scripted: freeze all | 3 | 61534 | | | |
| scripted: simple script | 3 | 45720 | | | |

A small sample: read it as an indication, not proof.
