import { useState } from "react"

import Player from "./components/Player"
import GameBoard from "./components/GameBoard"
import Log from "./components/Log"

const WINNING_COMBINATIONS = [
  [
    { row: 0, col: 0 },
    { row: 0, col: 1 },
    { row: 0, col: 2 },
  ],
  [
    { row: 1, col: 0 },
    { row: 1, col: 1 },
    { row: 1, col: 2 },
  ],
  [
    { row: 2, col: 0 },
    { row: 2, col: 1 },
    { row: 2, col: 2 },
  ],
  [
    { row: 0, col: 0 },
    { row: 1, col: 0 },
    { row: 2, col: 0 },
  ],
  [
    { row: 0, col: 1 },
    { row: 1, col: 1 },
    { row: 2, col: 1 },
  ],
  [
    { row: 0, col: 2 },
    { row: 1, col: 2 },
    { row: 2, col: 2 },
  ],
  [
    { row: 0, col: 0 },
    { row: 1, col: 1 },
    { row: 2, col: 2 },
  ],
  [
    { row: 0, col: 2 },
    { row: 1, col: 1 },
    { row: 2, col: 0 },
  ],
]

function deriveActivePlayer(gameTurns) {
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    return "O"
  }

  return "X"
}

function deriveGameBoard(gameTurns) {
  const gameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ]

  for (const turn of gameTurns) {
    const { row, col } = turn.square
    gameBoard[row][col] = turn.player
  }

  return gameBoard
}

function deriveWinner(gameBoard) {
  for (const combination of WINNING_COMBINATIONS) {
    const [{ row, col }] = combination
    const symbol = gameBoard[row][col]

    if (
      symbol &&
      combination.every(
        ({ row: winningRow, col: winningCol }) =>
          gameBoard[winningRow][winningCol] === symbol
      )
    ) {
      return symbol
    }
  }

  return null
}

function App() {
  const [gameTurns, setGameTurns] = useState([])
  const [players, setPlayers] = useState({
    X: "Player 1",
    O: "Player 2",
  })

  const gameBoard = deriveGameBoard(gameTurns)
  const activePlayer = deriveActivePlayer(gameTurns)
  const winner = deriveWinner(gameBoard)
  const isDraw = !winner && gameTurns.length === 9

  function handleSelectSquare(row, col) {
    setGameTurns((prevTurns) => {
      const currentBoard = deriveGameBoard(prevTurns)

      if (
        currentBoard[row][col] ||
        deriveWinner(currentBoard) ||
        prevTurns.length === 9
      ) {
        return prevTurns
      }

      const currentPlayer = deriveActivePlayer(prevTurns)
      return [
        { square: { row, col }, player: currentPlayer },
        ...prevTurns,
      ]
    })
  }

  function handleChangePlayerName(symbol, name) {
    setPlayers((prevPlayers) => ({
      ...prevPlayers,
      [symbol]: name,
    }))
  }

  function handleRematch() {
    setGameTurns([])
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            name={players.X}
            symbol="X"
            turn={!winner && !isDraw && activePlayer === "X"}
            onChangeName={handleChangePlayerName}
          />
          <Player
            name={players.O}
            symbol="O"
            turn={!winner && !isDraw && activePlayer === "O"}
            onChangeName={handleChangePlayerName}
          />
        </ol>
        <GameBoard
          onSelectSquare={handleSelectSquare}
          turns={gameTurns}
          disabled={Boolean(winner) || isDraw}
        />
        {(winner || isDraw) && (
          <div id="game-over">
            <h2>{isDraw ? "It's a draw!" : `${players[winner]} won!`}</h2>
            <p>Want to play again?</p>
            <button onClick={handleRematch}>Rematch</button>
          </div>
        )}
      </div>
      <Log turns={gameTurns} players={players} />
    </main>
  )
}

export default App
