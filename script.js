// Game state
let gameState = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    gameMode: 'player', 
    gameActive: true,
    scores: {
        X: 0,
        O: 0
    }
};


const winningConditions = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]  
];

const cells = document.querySelectorAll('.cell');
const statusElement = document.getElementById('status');
const resetButton = document.getElementById('reset-btn');
const modeButton = document.getElementById('mode-btn');
const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const gameBoard = document.getElementById('game-board');

function initGame() {
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
        cell.classList.remove('x', 'o', 'disabled', 'winning');
    });
    updateDisplay();
}

function handleCellClick(index) {
    if (gameState.board[index] !== '' || !gameState.gameActive) {
        return;
    }

    makeMove(index);

    const result = checkGameResult();
    
    if (result) {
        if (result === 'win') {
            handleWin();
        } else if (result === 'draw') {
            handleDraw();
        }
        return;
    }

    gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    updateDisplay();

    if (gameState.gameMode === 'computer' && gameState.currentPlayer === 'O' && gameState.gameActive) {
        setTimeout(() => {
            makeComputerMove();
            const computerResult = checkGameResult();
            if (computerResult) {
                if (computerResult === 'win') {
                    handleWin();
                } else if (computerResult === 'draw') {
                    handleDraw();
                }
            } else {
                gameState.currentPlayer = 'X';
                updateDisplay();
            }
        }, 500);
    }
}

function makeMove(index) {
    gameState.board[index] = gameState.currentPlayer;
    cells[index].classList.add(gameState.currentPlayer.toLowerCase());
    cells[index].classList.add('disabled');
}

function makeComputerMove() {
    let move = findWinningMove('O'); 
    if (move === -1) {
        move = findWinningMove('X'); 
    }
    if (move === -1) {
        move = getBestMove();
    }
    
    if (move !== -1) {
        makeMove(move);
    }
}

function findWinningMove(player) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        const values = [gameState.board[a], gameState.board[b], gameState.board[c]];
        const playerCount = values.filter(val => val === player).length;
        const emptyCount = values.filter(val => val === '').length;
        
        if (playerCount === 2 && emptyCount === 1) {
            return condition.find(index => gameState.board[index] === '');
        }
    }
    return -1;
}

function getBestMove() {
    const center = 4;
    const corners = [0, 2, 6, 8];
    const edges = [1, 3, 5, 7];
    
    if (gameState.board[center] === '') {
        return center;
    }
    
    const availableCorners = corners.filter(index => gameState.board[index] === '');
    if (availableCorners.length > 0) {
        return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }
    
    const availableEdges = edges.filter(index => gameState.board[index] === '');
    if (availableEdges.length > 0) {
        return availableEdges[Math.floor(Math.random() * availableEdges.length)];
    }
    
    return -1;
}

function checkGameResult() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        const valueA = gameState.board[a];
        const valueB = gameState.board[b];
        const valueC = gameState.board[c];
        
        if (valueA !== '' && valueA === valueB && valueB === valueC) {
            condition.forEach(index => {
                cells[index].classList.add('winning');
            });
            return 'win';
        }
    }
    
    if (!gameState.board.includes('')) {
        return 'draw';
    }
    
    return null;
}

function handleWin() {
    gameState.gameActive = false;
    gameState.scores[gameState.currentPlayer]++;
    updateScores();
    statusElement.textContent = `Player ${gameState.currentPlayer} Wins! 🎉`;
    
    cells.forEach(cell => {
        cell.classList.add('disabled');
    });
}

function handleDraw() {
    gameState.gameActive = false;
    statusElement.textContent = "It's a Draw! 🤝";
    cells.forEach(cell => {
        cell.classList.add('disabled');
    });
}

function resetGame() {
    gameState.board = ['', '', '', '', '', '', '', '', ''];
    gameState.currentPlayer = 'X';
    gameState.gameActive = true;
    
    cells.forEach(cell => {
        cell.classList.remove('x', 'o', 'disabled', 'winning');
    });
    
    updateDisplay();
}

function updateDisplay() {
    if (gameState.gameActive) {
        if (gameState.gameMode === 'computer' && gameState.currentPlayer === 'O') {
            statusElement.textContent = "Computer's Turn...";
        } else {
            statusElement.textContent = `Player ${gameState.currentPlayer}'s Turn`;
        }
    }
}

function updateScores() {
    scoreXElement.textContent = gameState.scores.X;
    scoreOElement.textContent = gameState.scores.O;
}

function toggleGameMode() {
    if (gameState.gameMode === 'player') {
        gameState.gameMode = 'computer';
        modeButton.textContent = 'Play vs Player';
    } else {
        gameState.gameMode = 'player';
        modeButton.textContent = 'Play vs Computer';
    }
    resetGame();
}

resetButton.addEventListener('click', resetGame);
modeButton.addEventListener('click', toggleGameMode);

initGame();
