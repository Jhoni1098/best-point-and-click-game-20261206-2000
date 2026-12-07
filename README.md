[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Jhoni1098/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Jhoni1098/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Lantern Keeper's Last Night

A complete, original point and click adventure that runs offline in a desktop
browser from static files. Mara, the lighthouse keeper's apprentice, is alone
in the cottage while a storm rolls in off the bay — and the lamp is dark.

**The goal:** light the brass lantern, then unlock the storm door so the beam
can sweep the sea and guide the ships home.

## How to play

- **Click a hotspot** — the sea chest, the brass lantern, the storm door, or
  Pip the cat — and Mara walks over and uses it.
- **Click an inventory object** to pick it up in hand, then click where it
  belongs: the firefly oil goes in the lantern, the brass key turns the storm
  door.
- **Keyboard:** Tab cycles the hotspots, Enter uses the focused one, 1 and 2
  pick inventory objects, Esc puts an object away, R restarts.
- **Pip remembers:** the cat answers differently depending on what you have
  already done.

## The puzzle

1. Open the **sea chest** — inside are the brass key and a vial of firefly oil.
2. Select the **firefly oil** and click the **brass lantern** to light it.
3. Select the **brass key** and click the **storm door** to unlock it.
4. With the lantern lit and the door open, the beam goes out over the sea —
   you win.

## Play it

Open `game/index.html` in a desktop browser, or serve the folder with any
static server. No build step, no network requests, no external assets — every
pixel is drawn in code, every sound is synthesized live with WebAudio.

## Layout

- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `game/index.html` — the page; `game/style.css` — the frame and tooltip.
- `game/src/main.js` — boot, game loop, mouse and keyboard input.
- `game/src/state.js` — the whole game state, flags and inventory.
- `game/src/scene.js` — the painted cottage room, drawn fresh every frame.
- `game/src/characters.js` — Mara and Pip, drawn as readable silhouettes.
- `game/src/hotspots.js` — the clickable spots and what each one does.
- `game/src/dialogue.js` — every spoken line, including Pip's memory.
- `game/src/inventory.js` — the inventory strip and its object icons.
- `game/src/audio.js` — synthesized sound effects, no audio files.
- `screenshots/` — real renders of the game running in a browser.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
