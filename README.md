# Frostline Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/libin1120/frostline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/libin1120/frostline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete top-down curling game in a single static HTML file, built for
the make.fun "best curling game" bounty. You vs. the CPU over 3 or 5
ends, 4 stones per side per end, with real curl, sweeping, take-outs,
guards, freezes, hammer, a sudden-death tiebreak end and standard
scoring. Three difficulties tune the CPU's accuracy and shot choice.

## Play

Open `game/index.html` in a desktop browser. No build step and no
network resources — all art is drawn with Canvas 2D.

## Controls

- **Mouse move** — aim (the dotted line previews the curl)
- **Hold mouse / SPACE** — charge power, release to throw
- **A / D or the CURL buttons** — choose curl direction
- **Hold mouse / SPACE while sliding** — sweep: stretches the slide
  and straightens the line
- **Enter** — start / next end
- **M** — mute / unmute the synthesized sound (stone rumble, collision
  clack, brush hiss, scoring chime; no audio assets)

## Rules implemented

- Alternating throws, 4 stones per side, 3 or 5 ends, tiebreak if level
- Tactical shot call: the game reads the house and marks the suggested
  power (guard / draw / take-out) on the meter
- Aim preview integrates curl and friction, flags first contact and
  the predicted resting spot; shot stone and counting stones are ringed
- Friction, spin curl that breaks late, elastic stone collisions
- Hog-line and back-line removal
- Only the team closest to the button scores, one point per stone
  closer than the opponent's best
- The team that scores throws first next end
- CPU reads the house: take-outs, draws and guards

## Entry layout

- `game/index.html` — the whole game (static, offline)
- `screenshots/` — four renders of the game, cover first
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` with the vendored
  library (`MAKEFUN_OUTPUT_DIR=out node main.ts` to run it locally)
- `vendor/makefun-game.ts` — the kit's library, copied unchanged

## Showcase scenes

`game/index.html?demo=cover|sweep|house|score` renders deterministic
tableaus used for the screenshots.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
