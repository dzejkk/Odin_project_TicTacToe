// This is called the Module Pattern (or Revealing Module Pattern).

// prettier-ignore
const WINNING_COMBINATIONS = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

// state at module level

let gameState = {
  board: Array(9).fill(""),
  currentPlayer: "O",
  isActive: false,
  winner: null,
  isDraw: false,
  players: {
    O: { name: "Jakub", wins: 0 },
    X: { name: "Jozef", wins: 0 },
  },
};

// Helper function

function checkWinner() {
  return WINNING_COMBINATIONS.some((combo) =>
    combo.every((i) => gameState.board[i] === gameState.currentPlayer)
  );
}

// Public API

const game = {
  start() {
    gameState.board = Array(9).fill("");
    gameState.currentPlayer = "O";
    gameState.isActive = true;
    gameState.winner = null;
    gameState.isDraw = false;
  },

  makeMove(position) {
    if (!gameState.isActive || gameState.board[position] !== "") {
      return false;
    }

    gameState.board[position] = gameState.currentPlayer;

    if (checkWinner()) {
      gameState.winner = gameState.currentPlayer;
      gameState.players[gameState.currentPlayer].wins++;
      gameState.isActive = false;
    } else if (gameState.board.every((cell) => cell !== "")) {
      gameState.isDraw = true;
      gameState.isActive = false;
    } else {
      gameState.currentPlayer = gameState.currentPlayer === "O" ? "X" : "O";
    }

    return true;
  },

  getState() {
    return { ...gameState }; // ⚠️ ✅ create shallow copy // deep copy = structuredClone(gameState)
  },

  reset() {
    gameState.players.O.wins = 0;
    gameState.players.X.wins = 0;
    game.start();
  },
};

game.start();
game.makeMove(4);
game.makeMove(6);
game.makeMove(0);
game.makeMove(2);
game.makeMove(8);

let test = game.getState();

test;
