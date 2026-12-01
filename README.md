# Capsule Lab

A browser-based falling-capsule puzzle game inspired by classic color-matching arcade games. Built from scratch with HTML, CSS, vanilla JavaScript and Canvas, using the supplied original pixel-art tilesets.

## Features

- Eight-column, sixteen-row playfield; three virus and capsule colors.
- Match four or more horizontally or vertically to clear cells.
- Linked capsule halves stay together until one half is cleared; gravity and chain reactions follow.
- Progressive levels, three speed settings, next capsule preview, landing ghost, animated viruses, scoring and locally saved high score.
- Keyboard controls, fullscreen mobile gestures, pause, restart, original synthesized music and sound effects.

## Run locally

Extract the archive and open `index.html` in a modern browser. No installation or build is required. Alternatively, run `python -m http.server 8000` from the project directory and visit `http://localhost:8000`.

## Publish to GitHub Pages

Copy the contents of this project directory into a repository. In Settings > Pages, choose Deploy from a branch, select your branch (usually `main`) and `/ (root)`. No build workflow is needed.

## Controls

| Key | Action |
| --- | --- |
| Left / Right | Move |
| Down | Soft drop |
| Up / X | Clockwise rotation |
| Z | Counterclockwise rotation |
| Space | Hard drop |
| P / Escape | Pause / resume |

## Mobile controls

- Tap the lower left/right half to rotate counterclockwise/clockwise.
- Swipe left/right to move, or down to soft drop; hold the swipe to repeat.
- Tap the upper half or swipe up to pause. The next capsule stays visible above the board.
- Score, best, level and viruses remaining are visible in the overlays. Audio and speed controls are available there; speed is selectable between levels.

## Project layout

- `index.html`: interface and controls
- `css/style.css`: responsive layout
- `js/board.js`: board rules, matching, linked gravity and virus placement
- `js/music.js`: original synthesized arcade loop
- `js/game.js`: game loop, state, rendering, sound and input
- `assets/tilesets/`: supplied source artwork; horizontal capsule and virus sheets are used in gameplay
- `tests/board.test.js`: dependency-free rules tests (`node tests/board.test.js`)

## V2 limitations

Single-player only; no global leaderboard, controller support or saved game sessions. Difficulty and scoring are provisional. Bottle framing is CSS rather than the supplied square bottle tile. Mobile play fills the browser viewport (browser chrome may remain). The campaign runs from level 0 through 20, with four additional viruses per level. High scores use browser localStorage when available. No external requests are required.

Created in collaboration with AI. The supplied artwork is retained without modification; confirm its publication rights before distributing publicly.
