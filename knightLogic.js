/*jslint browser: true, for: true */

(function () {
    "use strict";

    var startButton;
    var boardSizeSelect;
    var statusText;
    var boardElement;
    var moves = [
        [2, 1],
        [1, 2],
        [-1, 2],
        [-2, 1],
        [-2, -1],
        [-1, -2],
        [1, -2],
        [2, -1]
    ];

    function isValidMove(board, size, x, y) {
        return (
            x >= 0 &&
            x < size &&
            y >= 0 &&
            y < size &&
            board[x][y] === -1
        );
    }

    function countAvailableMoves(board, size, x, y) {
        var count = 0;
        var i;
        var nextX;
        var nextY;

        for (i = 0; i < moves.length; i += 1) {
            nextX = x + moves[i][0];
            nextY = y + moves[i][1];

            if (isValidMove(board, size, nextX, nextY)) {
                count += 1;
            }
        }

        return count;
    }

    function findBestMove(board, size, x, y) {
        var possibleMoves = [];
        var i;
        var nextX;
        var nextY;

        for (i = 0; i < moves.length; i += 1) {
            nextX = x + moves[i][0];
            nextY = y + moves[i][1];

            if (isValidMove(board, size, nextX, nextY)) {
                possibleMoves.push({
                    onward: countAvailableMoves(board, size, nextX, nextY),
                    x: nextX,
                    y: nextY
                });
            }
        }

        if (possibleMoves.length === 0) {
            return null;
        }

        possibleMoves.sort(function (firstMove, secondMove) {
            return firstMove.onward - secondMove.onward;
        });

        return possibleMoves[0];
    }

    function solveKnightTour(size) {
        var board = [];
        var row;
        var col;
        var currentX = 0;
        var currentY = 0;
        var step;
        var nextMove;

        for (row = 0; row < size; row += 1) {
            board[row] = [];
            for (col = 0; col < size; col += 1) {
                board[row][col] = -1;
            }
        }

        board[currentX][currentY] = 0;

        for (step = 1; step < size * size; step += 1) {
            nextMove = findBestMove(board, size, currentX, currentY);

            if (nextMove === null) {
                return null;
            }

            currentX = nextMove.x;
            currentY = nextMove.y;
            board[currentX][currentY] = step;
        }

        return board;
    }

    function drawBoard(board, size) {
        var row;
        var col;
        var cell;
        var cellSize;
        var fontSize;
        var columnsValue;
        var rowsValue;

        boardElement.innerHTML = "";

        if (size === 16) {
            cellSize = 52;
            fontSize = 16;
        } else {
            cellSize = 26;
            fontSize = 8;
        }

        columnsValue = "repeat(" + size + ", " + cellSize + "px)";
        rowsValue = "repeat(" + size + ", " + cellSize + "px)";

        boardElement.style.gridTemplateColumns = columnsValue;
        boardElement.style.gridTemplateRows = rowsValue;

        for (row = 0; row < size; row += 1) {
            for (col = 0; col < size; col += 1) {
                cell = document.createElement("div");
                cell.className = "cell";

                if ((row + col) % 2 === 0) {
                    cell.className += " light-cell";
                } else {
                    cell.className += " dark-cell";
                }

                cell.style.width = cellSize + "px";
                cell.style.height = cellSize + "px";
                cell.style.fontSize = fontSize + "px";
                cell.textContent = String(board[row][col] + 1);

                boardElement.appendChild(cell);
            }
        }
    }

    function handleStartButtonClick() {
        var size = parseInt(boardSizeSelect.value, 10);
        var resultBoard;
        var successText;

        statusText.textContent = "Будується маршрут...";
        boardElement.innerHTML = "";

        window.setTimeout(function () {
            resultBoard = solveKnightTour(size);

            if (resultBoard !== null) {
                drawBoard(resultBoard, size);
                successText = "Маршрут успішно побудовано для дошки ";
                successText += size + " × " + size + ".";
                statusText.textContent = successText;
            } else {
                statusText.textContent = "Не вдалося побудувати маршрут.";
            }
        }, 50);
    }

    function init() {
        startButton = document.getElementById("startButton");
        boardSizeSelect = document.getElementById("boardSize");
        statusText = document.getElementById("statusText");
        boardElement = document.getElementById("board");

        startButton.addEventListener("click", handleStartButtonClick);
    }

    document.addEventListener("DOMContentLoaded", init);
}());