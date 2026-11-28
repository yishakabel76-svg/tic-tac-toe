# Tic Tac Toe

A two-player Tic Tac Toe game built with React and Vite. Players can edit their names, every move is recorded in a game log, and finished games can be restarted with a rematch button.

## Features

- Turn-based play for two players (`X` and `O`)
- Editable player names
- Win and draw detection
- Move history log
- Rematch button to start a new game

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint the source files |

## Structure

```
src/
  App.jsx                 # Game state, win/draw logic
  components/
    Player.jsx            # Player name + active turn
    GameBoard.jsx         # 3x3 board
    Log.jsx               # Move history
public/                   # Logo and background images
```
