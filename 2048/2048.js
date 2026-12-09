var board;
var score = 0;
var rows = 0;
var cols = 0;

var highss = JSON.parse(localStorage.getItem('2048_hscores')) || [];
var maxhs = 5;
var highscore = localhs();
var gameover = false;
var winshown = false;

function localhs() {
    var saved = localStorage.getItem('2048_hs');
    return saved ? parseInt(saved) : 0;

}

function savehs() {
    localStorage.setItem('2048_hs', highS.toString());

}

function savehs() {
    localStorage.setItem('2048_hs', JSON.stringify(hs));
}

window.onload = function() {
    setgame();
    setupUI();
    updatescoredisplay();
    renderhs()
}

function setupUI() {
    document.getElementById('newgbtn').addEventListener('click', showngmenu);
    document.getElementById('restartbtn').addEventListener('click', showrmenu);
}

function setgame() {
    board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ]
    for (let r =0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let t = document.createElement("div");
            t.id = r.toString() + "-" + c.toString();
            let num = board[r][c];
            updatet(t, num);
            document.getElementById("board").append(t); 
        }
    }

        
    
}
function updatet(t, num) {
    t.innerText = "";
    t.classList.value 
}