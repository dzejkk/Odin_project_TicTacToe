// State
let isOnTurn = true;
let gameIsActive = true;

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
    if (
      turnPosition >= 0 &&
      turnPosition < gameBoard.length &&
      gameBoard[turnPosition] === ""
    ) {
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

////////////////CHECK FOR WIN/////////////////////////////////////////////

function checkWinner(playerName) {
  const playerPositions = gameState.positions[playerName];
  return winningOptions.some((option) =>
    option.every((pos) => playerPositions.includes(pos))
  );
}

////////////////////////////////GAME//////////////////////////////////////
function createGame(turn, position) {
  let firstPlayerOnTurn = turn;
  let positionOnBoard = position;

  if (!gameIsActive) {
    console.log("Game is over");
    return;
  }

  if (firstPlayerOnTurn) {
    if (playerOne.playerTurn(positionOnBoard)) {
      gameState.scores[playerOne.playerName] += 1;
      gameState.positions[playerOne.playerName].push(positionOnBoard);
      isOnTurn = false;
      if (checkWinner(playerOne.playerName)) {
        console.log("player one wins");
        gameIsActive = !gameIsActive;
      }
    } else {
      console.log("Position already taken!");
    }
  } else {
    if (playerTwo.playerTurn(positionOnBoard)) {
      gameState.scores[playerTwo.playerName] += 1;
      gameState.positions[playerTwo.playerName].push(positionOnBoard);
      isOnTurn = true;
      if (checkWinner(playerTwo.playerName)) {
        console.log("player two wins");
        gameIsActive = !gameIsActive;
      }
    } else {
      console.log("Position already taken!");
    }
  }
}

// Simulate game moves
createGame(isOnTurn, 3); // O
createGame(isOnTurn, 2);
createGame(isOnTurn, 4); // O
createGame(isOnTurn, 1);
createGame(isOnTurn, 5); // O
createGame(isOnTurn, 0);
createGame(isOnTurn, 6); // O
createGame(isOnTurn, 7);

console.log(gameState);
