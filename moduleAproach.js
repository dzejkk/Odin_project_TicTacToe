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
    O: { name: Jakub, wins: 0 },
    X: { name: Jozef, wins: 0 },
  },
};
