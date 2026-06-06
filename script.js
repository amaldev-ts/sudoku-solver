// ─────────────────────────────────────────
//  BUILD THE 9×9 GRID
// ─────────────────────────────────────────
function buildGrid() {
    const board = document.getElementById('sudokuBoard');
    board.innerHTML = '';

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const input = document.createElement('input');
            input.type        = 'text';
            input.maxLength   = 1;
            input.className   = 'cell';
            input.dataset.row = row;
            input.dataset.col = col;
            input.id          = `cell-${row}-${col}`;

            // Only allow 1-9
            input.addEventListener('input', function () {
                this.value = this.value.replace(/[^1-9]/g, '');
                if (this.value) {
                    this.classList.add('user-input');
                } else {
                    this.classList.remove('user-input');
                }
            });

            // Arrow-key navigation between cells
            input.addEventListener('keydown', navigateCells);

            board.appendChild(input);
        }
    }
}

// ─────────────────────────────────────────
//  KEYBOARD NAVIGATION
// ─────────────────────────────────────────
function navigateCells(e) {
    const row = parseInt(this.dataset.row);
    const col = parseInt(this.dataset.col);
    let newRow = row, newCol = col;

    switch (e.key) {
        case 'ArrowUp':    newRow = Math.max(0, row - 1); break;
        case 'ArrowDown':  newRow = Math.min(8, row + 1); break;
        case 'ArrowLeft':  newCol = Math.max(0, col - 1); break;
        case 'ArrowRight': newCol = Math.min(8, col + 1); break;
        default: return;
    }

    e.preventDefault();
    document.getElementById(`cell-${newRow}-${newCol}`).focus();
}

// ─────────────────────────────────────────
//  READ BOARD FROM DOM
// ─────────────────────────────────────────
function readBoard() {
    const grid = [];
    for (let row = 0; row < 9; row++) {
        grid[row] = [];
        for (let col = 0; col < 9; col++) {
            const val = document.getElementById(`cell-${row}-${col}`).value;
            grid[row][col] = val ? parseInt(val) : 0;
        }
    }
    return grid;
}

// ─────────────────────────────────────────
//  WRITE SOLVED BOARD TO DOM
// ─────────────────────────────────────────
function writeBoard(grid, original) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const cell = document.getElementById(`cell-${row}-${col}`);
            cell.value = grid[row][col];

            // Mark newly solved cells (not entered by user)
            if (original[row][col] === 0) {
                cell.classList.add('solved');
                cell.classList.remove('user-input');
            }
        }
    }
}

// ─────────────────────────────────────────
//  SUDOKU VALIDATION HELPER
// ─────────────────────────────────────────
function isValid(grid, row, col, num) {
    // Check row
    for (let c = 0; c < 9; c++) {
        if (grid[row][c] === num) return false;
    }

    // Check column
    for (let r = 0; r < 9; r++) {
        if (grid[r][col] === num) return false;
    }

    // Check 3×3 box
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;

    for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) {
            if (grid[r][c] === num) return false;
        }
    }

    return true;
}

// ─────────────────────────────────────────
//  BACKTRACKING SOLVER
// ─────────────────────────────────────────
function solve(grid) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] === 0) {
                // Try numbers 1–9
                for (let num = 1; num <= 9; num++) {
                    if (isValid(grid, row, col, num)) {
                        grid[row][col] = num;

                        if (solve(grid)) return true;  // Recurse

                        grid[row][col] = 0;  // Backtrack
                    }
                }
                return false;  // No valid number found
            }
        }
    }
    return true;  // All cells filled ✅
}

// ─────────────────────────────────────────
//  VALIDATE USER INPUT (check conflicts)
// ─────────────────────────────────────────
function validateInput(grid) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const num = grid[row][col];
            if (num !== 0) {
                // Temporarily remove the number to check conflicts
                grid[row][col] = 0;
                if (!isValid(grid, row, col, num)) {
                    grid[row][col] = num;
                    return false;
                }
                grid[row][col] = num;
            }
        }
    }
    return true;
}

// ─────────────────────────────────────────
//  SHOW MESSAGE
// ─────────────────────────────────────────
function showMessage(text, type) {
    const msg = document.getElementById('message');
    msg.textContent  = text;
    msg.className    = `message ${type}`;
}

// ─────────────────────────────────────────
//  MAIN: SOLVE BUTTON
// ─────────────────────────────────────────
function solveSudoku() {
    const original = readBoard();

    // Deep copy for solving
    const grid = original.map(row => [...row]);

    // Check for conflicts in user input
    if (!validateInput(grid)) {
        showMessage('❌ Invalid puzzle! Check for duplicate numbers.', 'error');
        return;
    }

    // Run backtracking solver
    if (solve(grid)) {
        writeBoard(grid, original);
        showMessage('🎉 Sudoku Solved Successfully!', 'success');
    } else {
        showMessage('❌ No solution exists for this puzzle.', 'error');
    }
}

// ─────────────────────────────────────────
//  CLEAR BOARD
// ─────────────────────────────────────────
function clearBoard() {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const cell = document.getElementById(`cell-${row}-${col}`);
            cell.value = '';
            cell.classList.remove('solved', 'user-input');
        }
    }
    document.getElementById('message').textContent = '';
    document.getElementById('message').className   = 'message';
}

// ─────────────────────────────────────────
//  LOAD EXAMPLE PUZZLE
// ─────────────────────────────────────────
function loadExample() {
    clearBoard();

    const example = [
        [5, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 9, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 2, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 0, 2, 8, 0],
        [0, 0, 0, 4, 1, 9, 0, 0, 5],
        [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ];

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (example[row][col] !== 0) {
                const cell = document.getElementById(`cell-${row}-${col}`);
                cell.value = example[row][col];
                cell.classList.add('user-input');
            }
        }
    }

    showMessage('📋 Example puzzle loaded! Click Solve.', 'success');
}

// ─────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────
buildGrid();