// State
let isOnTurn = true;

// Possible winning choices
let winningOptions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Game board
function createGameBoard() {
  return ["", "", "", "", "", "", "", "", ""];
}

const gameBoard = createGameBoard();

// Game score state
let gameState = {
  scores: {},
  positions: {},
};

// Players
function createPlayer(name, symbol) {
  let playerName = name;
  let playerSymbol = symbol;
  const playerTurn = (turnPosition) => {
    if (gameBoard[turnPosition] === "") {
      gameBoard[turnPosition] = playerSymbol;
      return true; // Move successful
    }
    return false; // Move failed
  };
  return { playerName, playerSymbol, playerTurn };
}

const playerOne = createPlayer("Jakub", "O");
const playerTwo = createPlayer("Jozef", "X");

//////////////////////INITIAL STATE FOR GAME//////////////////////////////

gameState.scores[playerOne.playerName] = 0;
gameState.scores[playerTwo.playerName] = 0;
gameState.positions[playerOne.playerName] = [];
gameState.positions[playerTwo.playerName] = [];

////////////////////////////////GAME//////////////////////////////////////
function createGame(turn, position) {
  let firstPlayerOnTurn = turn;
  let positionOnBoard = position;

  if (firstPlayerOnTurn) {
    if (playerOne.playerTurn(positionOnBoard)) {
      gameScore[playerOne.playerName] =
        (gameScore[playerOne.playerName] || 0) + 1;
      isOnTurn = false;
    } else {
      console.log("Position already taken!");
    }
  } else {
    if (playerTwo.playerTurn(positionOnBoard)) {
      gameScore[playerTwo.playerName] =
        (gameScore[playerTwo.playerName] || 0) + 1;
      isOnTurn = true;
    } else {
      console.log("Position already taken!");
    }
  }
}

// Simulate game moves
// createGame(isOnTurn, 2); // Jakub (O) at position 2
// createGame(isOnTurn, 3); // Jozef (X) at position 3
// createGame(isOnTurn, 6); // Jakub (O) at position 6
// createGame(isOnTurn, 1); // Jozef (X) at position 1

// console.log(gameBoard);
// console.log(gameScore);

console.log(gameState);
