let board = [];
let rows = 8;
let colm = 8;

let minecount = 10;
let minelocation = [];

let clicked = 0;
let flagplaced = 0;
let flagmode = false;


let gameover =  false ;
let firstclick = true;


let score = 0;
let seconds =0;
let timerinterval = null;

const LEVELS = {
    easy: {rows: 8, colm:8, mine: 10, ts: 44, multiplyer: 1 },
    medium: {rows: 12, colm:12, mine: 25, ts: 34, multiplyer: 2 },
    hard: {rows: 16, colm:16, mine:50, ts: 26, multiplyer: 3 },
    hacker: {rows: 22, colm:22, mine: 99, ts: 20, multiplyer: 4 },

    
};

const tilepoint = 5;
const flagbonus = 10;
const timebonuspers = 2;
const highscorekey = "minesweeper_high_score";
const besttimekey = "best_time"

let level = "easy"
window.onload = function() {
    document.querySelectorAll(".diffbtn").forEach(btn =>{
        btn.addEventListener("click", () =>setlevel(btn.dataset.level))
    });
    

    document.getElementById("flagbtn").addEventListener("click", setflag);
    document.getElementById("newgame").addEventListener("click", startgame);

    document.getElementById("overlayrestart").addEventListener("click", startgame);
    startgame();

}
function setlevel(lvl) {
    level = lvl;
    document.querySelectorAll(".diffbtn").forEach(btn =>{
        besttimekey.classlist.toggle("active", btn.dataset.level === lvl)

    });
    startgame();
}
function loadhighscore() {
    try{
        return JSON.parse(localStorage.getItem(highscorekey)) || {};

    }catch(e) {
        return{};
    }
}
function loadbesttime() {
    try {
        return JSON.parse(localStorage.getItem(besttimekey)) ||  {};

    } catch(e){
        return{};
    }
}
function savehighscore(level, sc) {
    let score = loadhighscore();
    if (!scores[lvl] || sc> score[lvl]) {
        score[lvl] = sc;
        localStorage.setItem(highscorekey,JSON.stringify(score));
        return true;
    }
    return false;
}
function savebesttime(lvl, t) {
    let time = loadbesttime();
    if (!time[lvl] || t< time[lvl]) {
        time[lvl] = t;
        localStorage.setItem(besttimekey,JSON.stringify(time));
        return true;

    }
    return false;
}

function gethighscore(lvl) {
    let score = loadhighscore();
    return score[lvl] || 0;
}
function getbesttime(lvl) {
    let time = loadbesttime();
    return time[lvl] || null;

}

function setmine(safeR, safeC) {
    //keeping first touch area safe and sound
    let safezone = new Set();
    for(let dr = -1 ; dr <=1; dr++) {
        for(let dc = -1 ; dc <= 1; dc++){
            let r = safeR + dr ;
            let c = safeC + dc;
            if(r>= 0 && r< rows && c>= 0 && c < colm) {
                safezone.add(r.toString() + "-" + c.toString());
            
            }

        }
    }
    let mineleft = minecount;
    while (mineleft> 0) {
        let r = Math.floor(Math.random() * rows);
        let c = Math.floor(Math.random() * colm);
        
        let id = r.toString() + "-" + c.toString();
        if(!minelocation.includes(id) && !safezone.has(id)) {
            minelocation.push(id);
            mineleft -= 1;
        }
    }
}
function startgame() {
    let lvl = LEVELS[level];
    rows = lvl.rows ;
    colm = lvl.colm ;
    minecount =lvl.mine;

    board = [];
    minelocation = [];
    clicked = 0;
    flagplaced = 0;
    gameover = false;
    firstclick = true;
    score = 0;
    seconds = 0;
    clearInterval(timerinterval);

    document.getElementById("board").innerHTML ="";
    document.getElementById("board").style.setProperty("--s", lvl.ts + "px");
    document.getElementById("timer").innerText = "0";
    document.getElementById("score").innerText = "0";
    updateminecounter();

    document.getElementById("highscore").innerText = gethighscore(level);
    document.getElementById("overlay").classlist.add("hidden");

    // building grid
    for (let r = 0; r < rows; r++ ) {
        let row = [];
        for (let c =0; c < colm; c++) {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            tile.addEventListener("click", clicktile);
            tile.addEventListener("contextmenu", toggleflag);
            document.getElementById("board").append(tile);
            row.push(tile);
        }
        board.push(row);
    }



}
function updateminecounter () {
    document.getElementById("minecount").innerText = minecount - flagplaced;

}
function setflag() {
    if(flagmode){
        flagmode = false;
        document.getElementById("flagbtn").innerText = "🚩  Flag Mode: OFF";

        document.getElementById("flagbtn").classList.remove("active");
    }
    else{
        flagmode = true;
         document.getElementById("flagbtn").innerText = "🚩  Flag Mode: ON";

        document.getElementById("flagbtn").classList.remove("active");
    }
}
function toggleflag(e) {
    if (e) {
        e.preventdefault();
    }
    if(gameover || this.classList.contains("clicked")){
        return;
    }
    if (this.innerText == "🚩") {
        this.innerText == "";

        this.classList.remove("flagged");
        flagplaced--;

    } else if (flagplaced< minecount) {
        this.innerText = "🚩";
        this.classlist.add("flagged");
        flagplaced++;

    }
    updateminecounter();
}
function starttimer() {
    timerinterval = setInterval(() => {
        seconds++;
        document.getElementById("timer").innerText= seconds;
        
    }, 1000);
}
function addscore(points) {
    score += points;
    document.getElementById("score").innerText = score;
}
function clicktile() {
    if( gameover || this.classList.contains("clicked")){
        return;
    }
    let tile = this;
    if (flagmode) {
        toggleflag.call(tile, null);
        return;
    
    }
    if (tile.innerText == "🚩") {
        return;


    }
    if (firstclick){
        firstclick = false;
        let coords = tile.id.split("-");
        setmine(parseInt(coords[0]), parseInt(coords[1]));
        starttimer();
    }
    if (minelocation.includes(tile.id)) {
        gameover = true;
        clearInterval(timerinterval);
        revealmine();
        showendscreen(false);
        return;
    }

    let coords = tile.id.split("-");
    let r = parseInt(coords[0]);
    let c = parseInt(coords[1]);
    checkmine (r, c);


}

function revealmine() {
    for (let r = 0; r < rows;  r++) {
        for(let c = 0; c< colm; c++){
            let tile = board[r][c];

            if (minelocation.includes(tile.id)){
                tile.innerText = "💣";
                tile.classList.add("tmine");
            }
        }
    }
}
function checkmine(r,c) {
    if(r<0 || r >= rows || c< 0 || c>= colm){
        return;
    }
    if (board[r][c].classList.contains("clicked")){
        return;
    }
    board[r][c].classList.add("clicked");
    board[r][c].classList.remove("flagged");
    clicked += 1;

    let lvl = LEVELS[level];
    addscore(tilepoint * lvl.multiplyer);
    let minefound = 0;
    minefound += checktile(r-1, c-1);
    minefound += checktile(r-1, c);
    minefound += checktile(r-1, c+1);

    minefound += checktile(r, c-1);
    minefound += checktile(r, c+1);


    minefound += checktile(r+1, c-1);
    minefound += checktile(r+1, c);
    minefound += checktile(r+1, c+1);
    if (minefound> 0) {
        board[r][c].innerText = minefound;
        board[r][c].classList.add("x" + minefound.toString());


    }
    else {
        board[r][c].innerText= "";
        
        checkmine(r-1,c-1);
        checkmine(r-1,c);
        checkmine( r-1,c+1);

           
        checkmine(r,c-1);
        checkmine(r,c+1);
             
        checkmine(r+1,c-1);
        checkmine(r+1,c);
        checkmine(r+1,c+1);

    }
    if(clicked == rows* colm - minecount) {
        gameover = true;
        clearInterval(timerinterval);
        wingame();
    }



}
function countcorrectflags() {
    let correct = 0;
    for( let r = 0; r < rows; r++) {
        for(let c = 0; c< colm; c++ ) {
            let tile = board[r][c];
                if (tile.innerText == "🚩" && minelocation.includes(tile.id)) {
                    correct++;
                }
            
        }
    }

    return correct;
}

function wingame() {
    let lvl = LEVELS[level];
    let correctflag = countcorrectflags();
    let fbonus = correctflag * lvl.multiplyer * flagbonus;
    let tbonus = seconds > 0 ? Math.max(0, (rows* colm - seconds)) * timebonuspers * lvl.multiplyer : 0;
    addscore(fbonus + tbonus);
    

    let newrecord = savehighscore(level,score);
    let besttime = getbesttime(level);
    let newbesttime = savebesttime(level, seconds);
    if (newbesttime) {
        besttime = seconds;
    }
    document.getElementById("highscore").innerText = gethighscore(level);

    let  detail = "Score: " + score + " (+" + fbonus + " flag bonus, +" + tbonus + " time bonus)" + 
    "<br>Time: " + seconds + "s";
    if (besttime !== null) {
        detail += " • Best time: " + besttime + "s";

    }
    if (newrecord)  {
        detail += "<br><b>🎉New High Score!</b>" ;

    }
    detail += "<br>gg wp";
    
    showendscreen(true, detail);

    
    
    

}
function showendscreen(won, detailHtml) {
    let title = document.getElementById("overlaytitle");
    if (won) {
        title.innerText = "🎉You Win!" ;
        title.style.color = "green";


    } else {
        title.innerText = "😞Game Over";
        title.style.color = "red";
        detailHtml = "Final score: " + score + "<br>High score: " + gethighscore(level);


    }
    document.getElementById("overlaydetail").innerHTML = detailHtml;
    document.getElementById("overlay").classList.remove("hidden");
}

    function checktile(r,c) {

        if(r >= 0 && r < rows && c>= 0 && c < colm) {
            return minelocation.includes(r + "-" + c) ? 1 : 0;

        }
        return 0;
    }
