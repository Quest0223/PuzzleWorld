var playerred = "R";
var playeryell = "Y";
var cplayer = playerred;

var gameover = false;
var board;

var row = 6;
var col = 7;
var curcol = [];

window.onload = function() {
    setgame();
} 

function setgame() {
    board = [];
    curcol = [5, 5, 5, 5, 5, 5, 5];

    for (let r = 0; r < row; r++) {
        let rowArr = [];
        for (let c = 0; c < col; c++) {
            row.push(' ');

            let ti = document.createElement("div");
            ti.id = r.toString() + "-" + c.toString();
            ti.classList.add("ti");
            ti.addEventListener("click", setp);
            document.getElementById("board").append(ti);
        }
        board.push(row);
    }
}

function setp() {
    if (gameover) {
        return;
    }


let coords = this.id.split("-");
let r = parseInt(coords[0]);
let c = parseInt(coords[1]);

r = curcol[c];

if (r < 0){
    return;
}

board[r][c] = cplayer;
let ti = document.getElementById(r.toString() + "-" + c.toString());
if (cplayer === playerred) {
    ti.classList.add("redp");
    cplayer = playeryell;

}
else {
    ti.classList.add("yellp");
    cplayer = playerred;
}

r -= 1;
curcol[c] = r;
checkwinner();
}
 

function checkwinner() {
    //for horizontal
    for (let r = 0 ; r < row; r++) {
        for(let c = 0; c < col - 3; c++) {
            if (board[r][c] !=' ') {
                if (board[r][c] == board[r][c+1] && board[r][c+1] == board[r][c+2] && board[r][c+2] == board[r][c+3]) {
                    setwinner(r, c);
                    return;
                }
            }
        }
    }

    //for vertical

    for (let c = 0; c < col; c++) {
        for (let r = 0; r < row - 3; r++) {
            if (board[r][c] != ' ') {
                if (board[r][c] == board[r+1][c] && board[r+1][c] == board[r+2][c] && board[r+2][c] == board[r+3][c]) {
                    setwinner(r, c);
                    return;
                }

            }
        }
    }

    //for anti diagonal
     for (let r = 0 ; r < row - 3; r++) {
        for(let c = 0; c < col - 3; c++) {
            if (board[r][c] !=' ') {
                if (board[r][c] == board[r+1][c+1] && board[r+1][c+1] == board[r+2][c+2] && board[r+2][c+2] == board[r+3][c+3]) {
                    setwinner(r, c);
                    return;
                }
            }
        }
    }

    //for diagonal
     for (let r = 3; r < row; r++) {
        for(let c = 0; c < col - 3; c++) {
            if (board[r][c] !=' ') {
                if (board[r][c] == board[r-1][c+1] && board[r-1][c+1] == board[r-2][c+2] && board[r-2][c+2] == board[r-3][c+3]) {
                    setwinner(r, c);
                    return;
                }
            }
        }
    }
}


function setwinner(r, c) {
    let winner = document.getElementById("Winner");
    if (board[r][c] == playerred) {
        winner.innerText = "Red Winssssssssssss!!!!!!!";

    }

    else {
        winner.innerText = "The winner is yellowwwwwwwwww!!!";
    }
    gameover = true;
    
}