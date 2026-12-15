# Pasar Pagi Twins — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sura19/spotdiff-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sura19/spotdiff-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that runs offline in a desktop
browser from its own files. Two near-identical pictures sit side by side;
click either one to ring a difference. Every scene is drawn procedurally on
canvas by the game's own code — no image assets, no fonts, no network.

## The four hunts

| Scene | Difficulty | Differences | Clock |
| --- | --- | --- | --- |
| 1. Pasar Pagi (morning market) | Easy | 7 | 3:00 |
| 2. The Glasshouse | Medium | 8 | 3:30 |
| 3. Harbour at Dusk | Hard | 9 | 4:00 |
| 4. The Night Library | Expert | 10 | 4:30 |

34 differences in all, hidden by design: a price sign that changed overnight,
a cat that left its crate, a sail that lost its stripe, a clock telling a
different time. Finishing a scene unlocks the next and earns up to three
stars for speed and accuracy; progress is kept in `localStorage`.

## How to play

- **Mouse:** click either picture to mark a difference. A correct find rings
  both panels with a satisfying chime; a wrong click costs **−5 seconds**
  and breaks your combo.
- **Combo:** finds in quick succession multiply your score up to ×5.
- **Hints:** limited per scene (H or the Hint button) — a dashed pulse shows
  the neighbourhood of one hiding difference, never the exact spot.
- **Keyboard:** arrow keys move the crosshair, Enter/Space marks, Tab switches
  panel, H hint, P pause, R restart, M mute, 1–4 jump to an unlocked scene.
- The big counter always shows how many differences are **LEFT**; the timer
  bar shrinks and turns red under 30 seconds.

## Run it

Open `game/index.html` in a desktop browser — that's it. Or run the entry
program with Node 22, which copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json`:

```sh
node main.ts
```

## Source layout

One clear job per file under `game/src/`:

- `main.js` — boot, render loop, marking, timer, modals
- `game-state.js` — hunt state, scoring, combo, hints, saved progress
- `hud.js` — counter, timer bar, progress dots, level/pause/end screens
- `input.js` — mouse clicks on either panel, keyboard crosshair
- `audio.js` — WebAudio synth chimes, thuds and fanfares (no audio files)
- `scenes.js` — the four hunts in rising difficulty
- `scene-market.js`, `scene-glasshouse.js`, `scene-harbour.js`,
  `scene-library.js` — one procedural painter per scene, each with its
  explicit list of differences
- `draw-helpers.js` — shared canvas primitives
- `shots.js` — deterministic screenshot states (`?shot=cover` etc.), each
  reachable in normal play

`vendor/makefun-game.ts` is the competition kit's dossier helper, copied
unchanged. Screenshots in `screenshots/` are real renders of this code.

MIT licensed — see `LICENSE`.
