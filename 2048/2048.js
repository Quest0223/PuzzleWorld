var board;
var score = 0;
var rows = 4;
var cols = 4;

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
    localStorage.setItem('2048_hs', highscore.toString());

}


window.onload = function() {
    setgame();
    setupUI();
    updatescoredisplay();
    renderhs();
      settwo();
    settwo();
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
    t.classList.value = "";
    t.classList.add("t");
    if (num > 0) {
        t.innerText = num.toString();
        if (num <= 4096) {
            t.classList.add("x"+num.toString());
        } else {
            t.classList.add("x8192");
        }
    }
}

document.addEventListener('keyup', (e) => {
    if(gameover) return;

    if(e.code == "ArrowLeft") {
        slidel();
        settwo();
    }
    if(e.code == "ArrowRight") {
        slider();
        settwo();
    }
    if(e.code == "ArrowUp") {
        slideu();
        settwo();
    }
    if(e.code == "ArrowDown") {
        slided();
        settwo();
    }

    document.getElementById("score").innerText = score;

    if (score > highscore) {
        highscore = score;
        savehs();
    }
    updatescoredisplay();

    if (!winshown && checkwin()) {
        showwin();

    }

    if (checkgover()) {
        showgover();

    }
});

function slide(row) {
    row = row.filter(num => num != 0);
    for (let i = 0; i < row.length-1; i++) {
        if(row[i] == row[i+1]) {
            row[i] *=2;
            row[i+1] = 0;
            score += row[i];
        }
    }
    row = row.filter(num => num != 0);
    while (row.length < cols) {
        row.push(0);
    }
    return row;

}

function slidel() {
    for(let r = 0; r < rows; r++) {
        let row = board[r];
        row = slide(row);
        board[r] = row;
        for (let c = 0; c < cols; c++) {
            let t = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updatet(t, num);
        }
    }
}
function slider() {
    for(let r = 0; r < rows; r++) {
        let row = board[r];
        row.reverse();
        row = slide(row);
        board[r] = row.reverse();
        for (let c = 0; c < cols; c++) {
            let t = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updatet(t, num);
        }
    }
}

function slideu() {
    for(let c = 0; c < cols; c++) {
        let row = [board[0][c], board[1][c], board[2][c], board[3][c]];
        row = slide(row);
        for (let r = 0; r < rows; r++) {
            board[r][c] = row[r];
            let t = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updatet(t, num);
        }
    }
}

function slided() {
    for(let c = 0; c < cols; c++) {
        let row = [board[0][c], board[1][c], board[2][c], board[3][c]];
        row.reverse();
        row = slide(row);
        row.reverse();
        for (let r = 0; r < rows; r++) {
            board[r][c] = row[r];
            let t = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updatet(t, num);
        }
    } 
}

function settwo() {
    if (!hasemptyt()) {
        return;
    }
    let found = false;
    while (!found) {
        let r = Math.floor(Math.random()*rows);
        let c = Math.floor(Math.random()*cols);

        if (board[r][c] == 0) {
            board[r][c] = 2;
            let t = document.getElementById(r.toString() + "-" + c.toString());
            t.innerText = "2";
            t.classList.add("x2");
            found = true;
        }
    }
}

function hasemptyt() {
    for(let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            if (board[r][c] == 0) {
                return true;
            } 
        }
    }
    return false;
}


function updatescoredisplay() {
    document.getElementById('score').innerText = score;
    document.getElementById('highs').innerText = highscore;

}

function addHs(finalscore) {
    var entry = {
        score: finalscore,
        date: new
        Date().toLocaleDateString()
    };
    highss.push(entry);
    highss.sort(function(a, b) {return b.score - a.score; });
    if (highss.length > maxhs) {
        highss = highss.slice(0, maxhs);

    }

    savehs();
    renderhs();

}

function renderhs() {
    var list = document.getElementById('highl');
    if (!list) return;
    list.innerHTML = '';
    if (highss.length === 0) {
        var li  = document.createElement('li');

        li.innerText = 'No scores till date';
        li.classList.add('emptyhs');
        list.appendChild(li);
        return;
    }
    highss.forEach(function(entry) {
        var li =  document.createElement('li');
        li.innerText = entry.score + ' (' + entry.date + ')' ;
        list.appendChild(li);
    });
}

function showoverlay(html) {
    var box = document.getElementById('overlaybox');
    box.innerHTML = html;

    document.getElementById('overlay').classList.add('show');
}

function hideoverlay() {
    document.getElementById('overlay').classList.remove('show');
}


function showngmenu() {
    showoverlay(
        '<h2>Wanna do a new game?</h2>' + '<p>U will lose progess dude.</p>' + 
        '<div class="overlaybtns">' + 
        '<button class="overlaybtn confirm" onclick="startnewg()">New Game</button>' +
        '<button class="overlaybtn cancel" onclick="hideoverlay()">Cancel</button>' +
        '</div>'
    );
}

function startnewg() {
    hideoverlay();
    resetboard();

}

function showrmenu() {
    showoverlay(
        '<h2>Restart Game?</h2>' +
        '<p>Board will be cleared.</p>' +
        '<div class="overlaybtns">' +
        '<button class="overlaybtn confirm" onclick="restartgame()">Restart</button>' + 
        '<button class="overlaybtn cancel" onclick="hideoverlay()">Cancel</button>' +
        '</div>'  

    );
}


function restartgame() {
    hideoverlay();
    resetboard();

}

function resetboard() {
    board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];
    score = 0;
    gameover = false;
    winshown = false;
    updatescoredisplay();
    for (let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            let t = document.getElementById(r.toString() + "-" + c.toString());
            updatet(t, 0);
        }
    }
    settwo();
    settwo();
}

function checkgover() {
    if (hasemptyt()) return false;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            var current = board[r][c];
            if(c < cols -1 && board[r][c+1] === current) return false;
            if(r < rows -1 && board[r+1][c] === current) return false;
        }
    }
    return true;
}

function checkwin() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if(board[r][c] === 2048) return true;
        }
    }
    return false;
}

function showgover() {
    gameover = true;
    addHs(score);
    if(score > highscore) {
        highscore = score;
        savehs();
    }

    updatescoredisplay();
    showoverlay(
        '<h2>GameOver!</h2>' +
        '<p>Congratulations! You can keep playing or start fresh.</p>' +
        '<div class="overlaybtns">' +
        '<button class="overlaybtn confirm" onclick="startnewg()">Play Again</button>' +
        '<button class="overlaybtn cancel" onclick="hideoverlay()">View Borad</button>' +
        '</div>'
    );

}

function showwin() {
    winshown = true;
    showoverlay(
        '<h2>You Winnnnnn!!!!!</h2>' +
        '<p>CONGRATULATIONS FOR THIS SUCESS!!</p>' +
        '<div class="overlaybtns">' +
        '<button class="overlaybtn confirm" onclick="hideoverlay()">Keep Playing</button>' +
        '<button class="overlaybtn cancel" onclick="startnewg()">New Game</button>' +
        '</div>'
        
    );
}