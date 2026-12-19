document.addEventListener("DOMContentLoaded",() => {
    const GRIDSIZE = 9;
    const BOXSIZE = 3;
    const EMPTYCELL = 0;
    const CELLSTOHIDE = 42;
    const savekey = "sudokuSave";   
    

    const board = document.getElementById("board");
    const newGameButton = document.getElementById("newGame");
    const resetButton = document.getElementById("reset");
    const saveButton = document.getElementById("save");
    const loadButton = document.getElementById("load");
    const message = document.getElementById("message");

    const basesoln = [
        [5, 3, 4, 6, 7, 8, 9, 1, 2],
        [6, 7, 2, 1, 9, 5, 3, 4, 8],
        [1, 9, 8, 3, 4, 2, 5, 6, 7],
        [8, 5, 9, 7, 6, 1, 4, 2, 3],
        [4, 2, 6, 8, 5, 3, 7, 9, 1],
        [7, 1, 3, 9, 2, 4, 8, 5, 6],
        [9, 6, 1, 5, 3, 7, 2, 8, 4],
        [2, 8, 7, 4, 1, 9, 6, 3, 5],
        [3, 4, 5, 2, 8, 6, 1, 7, 9]
    ];
    let current = [];
    let cluegrid = [];
    function copyGrid(grid) {
        return grid.map(row => row.slice());
    }

    function isgrid(grid) {
        return Array.isArray(grid) && grid.length === GRIDSIZE && grid.every(row => Array.isArray(row) && row.length === GRIDSIZE);
    }

    function sufflednum() {
        const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        for (let i = nums.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [nums[i], nums[j]] = [nums[j], nums[i]];
        }
        return nums;    
    }

    function makesoln() {
        const nummap = sufflednum();
        return basesoln.map(row => row.map(num => nummap[num - 1]));
    }

    function makepuzzle(soln) {
        const puzzle = copyGrid(soln);
        let hidden = 0;
        while (hidden < CELLSTOHIDE) {
            const row = Math.floor(Math.random() * GRIDSIZE);
            const col = Math.floor(Math.random() * GRIDSIZE);
            if (puzzle[row][col] !== EMPTYCELL) {
                puzzle[row][col] = EMPTYCELL;
                hidden++;
            }
        }
        return puzzle;
    }

    function setmessage(text) {
        message.textContent = text;
    }
    function startnewgame() {
        const soln = makesoln();
        current = makepuzzle(soln);
        cluegrid = copyGrid(current);
        renderboard();
        setmessage("NEW GAME STARTED!");

    }

    function renderboard() {
        board.innerHTML = "";

        for (let row = 0; row < GRIDSIZE; row++) {
            for (let col = 0; col < GRIDSIZE; col++) {
            
                board.appendChild(createcell(row, col));
            }   

        }
        refreshconflict();
    }

    function createcell(row, col) {
        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 1;
        input.classList.add("cell");
        input.dataset.row = row;
        input.dataset.col = col;


        const value = current[row][col];
        if (value !== EMPTYCELL) {
            input.value = value;
          if (cluegrid[row][col] !== EMPTYCELL) {
            input.disabled = true;
            input.classList.add("clue");
          }
        }
        input.addEventListener("input", (event) => 
            handlecellinput(event, row, col)
        );
        return input;   

    }
    function handlecellinput(event, row, col) {
        const typedValue = event.target.value.trim();
        if(/^[1-9]$/.test(typedValue)) {
            current[row][col] =  Number(typedValue);
        }
        else {
            current[row][col] = EMPTYCELL;
            event.target.value = "";
        }

        refreshconflict();
        if(checksol()) {
            setmessage("PUZZLE IS SOLVED!!!");
        }
    }

    function checksol() {
        for(let r = 0; r < GRIDSIZE; r++) {
            for(let c = 0; c < GRIDSIZE; c++) {
                if(current[r][c] === EMPTYCELL) return false;
            }
        }
        return findconflicts().length === 0;
    }

    function refreshconflict() {
        clearerrors();
        const conflicts = findconflicts();

        conflicts.forEach(([row, col]) => {
            const cell = board.querySelector(`input[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                cell.classList.add("error");
            }
            });
            setmessage(conflicts.length ? "CONFLICTS FOUND!" : "");
        }

        function clearerrors() {
            document.querySelectorAll(".cell.error").forEach(cell => {
                cell.classList.remove("error");
            });
        }
        function findconflicts() {
            const conflictscells = new Map();
            const remember = cells => {
                if (cells.length < 2) return;
                
                cells.forEach(([row, col]) => {
                    conflictscells.set(`${row},${col}`, cells);

                });
            };
            for (let line = 0; line < GRIDSIZE; line++) {
                collectduplicate(rowcells(line)).forEach(remember);
                collectduplicate(colcells(line)).forEach(remember);
            }
            for (let startRow = 0; startRow < GRIDSIZE; startRow += BOXSIZE) {
                for (let startCol = 0; startCol < GRIDSIZE; startCol += BOXSIZE) {
                    collectduplicate(boxcells(startRow, startCol)).forEach(remember);
                }
            }
            return Array.from(conflictscells.keys()).map(k => k.split(",").map(Number));
        }
        function rowcells(row) {
           return current[row].map((value, col) => ({row, col, value})).filter(cell => cell.value !== EMPTYCELL);

        }
        function colcells(col) {
        return current.map((row, rowIndex) => ({row: rowIndex, col, value: row[col]})).filter(cell => cell.value !== EMPTYCELL);
        }

        function boxcells(startRow, startCol) {
            const cells = [];
            for (let rowffset = 0; rowffset < BOXSIZE; rowffset++) {
                for (let colffset = 0; colffset < BOXSIZE; colffset++) {
                    const row = startRow + rowffset;
                    const col = startCol + colffset;
                    if (current[row] && current[row][col] !== EMPTYCELL) {
                        cells.push({row, col, value: current[row][col]});
                    }
                }
            }
            return cells;
        }
        function collectduplicate(cells) {
            
            const byValue = {};
            cells.forEach(cell => {
                if (!byValue[cell.value]) {
                    byValue[cell.value] = [];
                }
                byValue[cell.value].push(cell);
            });
            return Object.values(byValue).filter(cells => cells.length > 1);
        }


        function getcell(row, col) {
            return document.querySelector(`input[data-row="${row}"][data-col="${col}"]`);
        }
        newGameButton.addEventListener("click", startnewgame);
        resetButton.addEventListener("click", () => {
            current = copyGrid(cluegrid);
           renderboard();
           setmessage("GAME RESET!");
        });
        saveButton.addEventListener("click", () => {
            const saveData = {
                puzzle: cluegrid,
                current: current
            };
            localStorage.setItem(savekey, JSON.stringify(saveData));
            setmessage("GAME SAVED!");
        });
        loadButton.addEventListener("click", () => {
            const rawsavedData = localStorage.getItem(savekey);
            if (!rawsavedData) {
                setmessage("NO SAVED GAME FOUND!");
                return;
            }
            try {const savedData = JSON.parse(rawsavedData);
                if (!isgrid(savedData.puzzle) || !isgrid(savedData.current)) {
                    throw new Error("Invalid saved");
                }
                cluegrid = savedData.puzzle;
                current = savedData.current;
                renderboard();
                setmessage("GAME LOADED!");
            } catch (error) {
                setmessage("ERROR LOADING GAME!PLEASE START A NEW ONE.");
            }
        });

        startnewgame();
    });
