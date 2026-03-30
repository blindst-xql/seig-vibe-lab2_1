const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

const currentPlayerElement = document.getElementById('currentPlayer');
const gameStatusElement = document.getElementById('gameStatus');
const blackWinsElement = document.getElementById('blackWins');
const whiteWinsElement = document.getElementById('whiteWins');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const undoBtn = document.getElementById('undoBtn');
const restartBtn = document.getElementById('restartBtn');

const BOARD_SIZE = 15;
const CELL_SIZE = 30;
const PADDING = 15;

let board = [];
let currentPlayer = 'black';
let isGameRunning = false;
let isPaused = false;
let moveHistory = [];
let blackWins = 0;
let whiteWins = 0;

function initBoard() {
    board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));
}

function drawBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(PADDING + i * CELL_SIZE, PADDING);
        ctx.lineTo(PADDING + i * CELL_SIZE, PADDING + (BOARD_SIZE - 1) * CELL_SIZE);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(PADDING, PADDING + i * CELL_SIZE);
        ctx.lineTo(PADDING + (BOARD_SIZE - 1) * CELL_SIZE, PADDING + i * CELL_SIZE);
        ctx.stroke();
    }
    
    const starPoints = [
        { x: 3, y: 3 },
        { x: 11, y: 3 },
        { x: 7, y: 7 },
        { x: 3, y: 11 },
        { x: 11, y: 11 }
    ];
    
    ctx.fillStyle = '#333';
    starPoints.forEach(point => {
        ctx.beginPath();
        ctx.arc(
            PADDING + point.x * CELL_SIZE,
            PADDING + point.y * CELL_SIZE,
            3,
            0,
            Math.PI * 2
        );
        ctx.fill();
    });
}

function drawPieces() {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (board[row][col]) {
                drawPiece(row, col, board[row][col]);
            }
        }
    }
}

function drawPiece(row, col, color) {
    const x = PADDING + col * CELL_SIZE;
    const y = PADDING + row * CELL_SIZE;
    const radius = CELL_SIZE / 2 - 2;
    
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    
    if (color === 'black') {
        const gradient = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, radius);
        gradient.addColorStop(0, '#666');
        gradient.addColorStop(1, '#000');
        ctx.fillStyle = gradient;
    } else {
        const gradient = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, radius);
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(1, '#ddd');
        ctx.fillStyle = gradient;
    }
    
    ctx.fill();
    ctx.strokeStyle = color === 'black' ? '#000' : '#999';
    ctx.lineWidth = 1;
    ctx.stroke();
}

function updateUI() {
    currentPlayerElement.textContent = currentPlayer === 'black' ? '黑棋' : '白棋';
    currentPlayerElement.className = 'player-indicator' + (currentPlayer === 'white' ? ' white' : '');
    
    if (!isGameRunning) {
        gameStatusElement.textContent = '准备开始';
    } else if (isPaused) {
        gameStatusElement.textContent = '游戏暂停';
    } else {
        gameStatusElement.textContent = '游戏中';
    }
    
    blackWinsElement.textContent = blackWins;
    whiteWinsElement.textContent = whiteWins;
    
    startBtn.disabled = isGameRunning && !isPaused;
    pauseBtn.disabled = !isGameRunning || (isGameRunning && isPaused);
    undoBtn.disabled = !isGameRunning || isPaused || moveHistory.length === 0;
}

function getBoardPosition(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    
    const col = Math.round((x - PADDING) / CELL_SIZE);
    const row = Math.round((y - PADDING) / CELL_SIZE);
    
    if (row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE) {
        return { row, col };
    }
    return null;
}

function checkWin(row, col, color) {
    const directions = [
        [[0, 1], [0, -1]],
        [[1, 0], [-1, 0]],
        [[1, 1], [-1, -1]],
        [[1, -1], [-1, 1]]
    ];
    
    for (const [dir1, dir2] of directions) {
        let count = 1;
        
        let r = row + dir1[0];
        let c = col + dir1[1];
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === color) {
            count++;
            r += dir1[0];
            c += dir1[1];
        }
        
        r = row + dir2[0];
        c = col + dir2[1];
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === color) {
            count++;
            r += dir2[0];
            c += dir2[1];
        }
        
        if (count >= 5) {
            return true;
        }
    }
    
    return false;
}

function makeMove(row, col) {
    if (board[row][col] || !isGameRunning || isPaused) {
        return false;
    }
    
    board[row][col] = currentPlayer;
    moveHistory.push({ row, col, player: currentPlayer });
    
    drawBoard();
    drawPieces();
    
    if (checkWin(row, col, currentPlayer)) {
        endGame(currentPlayer);
        return true;
    }
    
    currentPlayer = currentPlayer === 'black' ? 'white' : 'black';
    updateUI();
    
    return true;
}

function undoMove() {
    if (moveHistory.length === 0 || !isGameRunning || isPaused) {
        return;
    }
    
    const lastMove = moveHistory.pop();
    board[lastMove.row][lastMove.col] = null;
    currentPlayer = lastMove.player;
    
    drawBoard();
    drawPieces();
    updateUI();
}

function startGame() {
    initBoard();
    moveHistory = [];
    currentPlayer = 'black';
    isGameRunning = true;
    isPaused = false;
    
    drawBoard();
    updateUI();
}

function pauseGame() {
    if (!isGameRunning) {
        return;
    }
    
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? '继续' : '暂停';
    updateUI();
}

function restartGame() {
    initBoard();
    moveHistory = [];
    currentPlayer = 'black';
    isGameRunning = false;
    isPaused = false;
    pauseBtn.textContent = '暂停';
    
    drawBoard();
    updateUI();
}

function endGame(winner) {
    isGameRunning = false;
    
    if (winner === 'black') {
        blackWins++;
        gameStatusElement.textContent = '黑棋获胜！';
    } else {
        whiteWins++;
        gameStatusElement.textContent = '白棋获胜！';
    }
    
    updateUI();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(canvas.width / 2 - 100, canvas.height / 2 - 40, 200, 80);
    
    ctx.fillStyle = '#333';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(
        winner === 'black' ? '黑棋获胜！' : '白棋获胜！',
        canvas.width / 2,
        canvas.height / 2
    );
}

canvas.addEventListener('click', (event) => {
    const position = getBoardPosition(event);
    if (position) {
        makeMove(position.row, position.col);
    }
});

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
undoBtn.addEventListener('click', undoMove);
restartBtn.addEventListener('click', restartGame);

initBoard();
drawBoard();
updateUI();