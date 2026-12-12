# Lantern Maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/feifei123111/lantern-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/feifei123111/lantern-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

The old garden maze has gone dark. You carry a lantern that lights only a few
steps ahead — but every path you walk is remembered, dimly, on your map.
Gather the five fallen stars and find the golden door.

## How to play

- **Arrow keys / WASD** — walk the maze
- **Click any cell** — your feet pathfind there on their own (breadth-first search)
- **H** — toggle the hint path to the golden door
- **R** — roll a brand-new maze

Three sizes (Cozy 15×11, Classic 21×15, Grand 29×21). Every maze is grown
fresh from a seed with a recursive-backtracker generator plus a few braided
loops, so there is never one single correct route. The sidebar tracks your
time, steps, stars and explored percentage, and keeps a remembered minimap:
explored cells stay dim, the golden door is always marked. Finish to earn a
grade (S–D) and a star rating; your best run per size is kept in
`localStorage`.

## Tech

One static file — `game/index.html` — no network, no dependencies. Canvas 2D
rendering with a flickering lantern light pool, smooth cell-to-cell movement,
and seeded procedural generation. `main.ts` is the Node 22 hand-in that copies
the game and screenshots to the output directory and writes `dossier.json`.
