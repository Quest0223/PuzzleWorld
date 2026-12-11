const HUMAN = "X";
const COMP = "0";
const EMPTY = "";

const winningl = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const board = Array(9).fill(EMPTY);
const scores = { player: 0, computer: 0, draws: 0 };

let history = [];
let diff = "normal";
let humant = true;
let gameover = false;
let round = 1;
let computertimer;

const boardelement = document.getElementById("board");
const statuselement = document.getElementById("status");

for (let i = 0; i < 9; i++) {
    const ti = document.createElement("button");
    ti.className = "ti";
    ti.addEventListener("click", () => playhuman(i));
    boardelement.appendChild(ti);


}
const tis = [...boardelement.children];

function render() {
    tis.forEach((ti, i) => {
        ti.textContent = board[i];
        ti.className = "ti";

        if (board[i])  ti.classList.add(board[i].tolowercase());

        ti.disabled = board[i] !== EMPTY || !humant || gameover;


    });

    document.getElementById("players").textContent = scores.player ;
     document.getElementById("comps").textContent = scores.computer ;
      document.getElementById("drs").textContent = scores.draws ;
       document.getElementById("round").textContent = scores.round ;

        document.getElementById("undo").disabled =
        history.length === 0 || gameover || !humant;
       
}

function playhuman(index) {
    if (!humant || gameover || board[index] !== EMPTY )  return;
    makemove(index, HUMAN);
    if(checkg()) return;
    humant = false;
    statuselement.textContent = "Computer is thinking.....";
    render();

    computertimer = setTimeout(playc, 500);

}
function playc() {
    const moves = getmo();
    if(!moves.length) return;
    let move;

    if(diff === "easy") {
        move = moves[Math.floor(Math.random() * moves.length)];

    } else if (diff === "normal") {
        move = findwmove(COMP) ?? findwmove(HUMAN);

        if (move === null || move === undefined) {
            const preferred = [4, 0, 2, 6, 8].filter(i => board[i] === EMPTY);

            move = preferred.length
            ? preferred[Math.floor(Math.random() * preferred.length)]
            : moves[0];
        }
    } else {
        move = bestm();
    }

    makemove(move, COMP);
    if(!checkg()) {
        humant = true;
        statuselement.textContent = "Your turn.";
        render();
    }
}

function makemove(index, player) {
    board[index] = player;
    history.push({index, player});
    render();
}

function getmo() {
    return board
      .map((value, i) => value === EMPTY ? i : null)
      .filter(i => i !== null);

}

function findwinner(position) {
    for (const line of winningl) {
        const [a, b, c] = line;
        if (
            position[a] &&
            position[a] === position[b] &&
            position[a] === position[c]
        ) {
            return { player: position[a], line };
        }
    }
    return null;
}

function findwmove(player) {
    for (const i of getmo()) {
        board[i] = player;
        const wins = findwinner(board)?.player === player;
        board[i] = EMPTY;

        if (wins) return i;

    }
    return null;
}

function checkg() {
    const result = findwinner(board);
    
    if (result) {
        gameover = true;

        if (result.player === HUMAN) {
            scores.player++;
            statuselement.textContent = "You Win!";
        } 
        else {
            scores.computer++;
            statuselement.textContent = "Better luck, Next Time!";
        }

        result.line.forEach(i => tis[i].classList.add("winner"));
    }


        else if (getmo().length === 0) {
            gameover = true;
            scores.draws++;
            statuselement.textContent = "Its a Draw!";
        }
        else {
            return false;
        }

        humant = false;
        render();

        return true;
    
}

function bestm() {
    let bests = -Infinity;
    let move = getmo()[0];

    for(const i of getmo()) {
        board[i] = COMP;
        const score = minimax(false, 0);
        board[i] = EMPTY;

        if( score > bests) {
            bests = score;
            move = i;
        }


    }
    return move;
}

function minimax(compt, depth) {
    const winner = findwinner(board);

    if (winner?.player === COMP) return 10 - depth;
    if (winner?.player === HUMAN) return depth - 10;
    if (getmo().length === 0) return 0;

    let bests = compt ? -Infinity : Infinity;

    for(const i of getmo()) {
        board[i] = compt ? COMP : HUMAN;

        const score = minimax(!compt, depth + 1);

        board[i] = EMPTY;

        bests = compt
        ? Math.max(bests, score)
        : Math.max(bests, score);
    }

    return bests;
}

function newround(inround = true) {
    clearTimeout(computertimer);

    if (inround) round++;

    board.fill(EMPTY);
    history = [];
    humant = true;
    gameover = false;

    statuselement.textContent = "Your Turn.";

    render();

}

document.getElementById("newround").addEventListener("click", () => newround());

document.getElementById("reset").addEventListener("click", () => {
    scores.player = 0;
    scores.computer = 0;
    scores.draws = 0;
    round = 0;

    newround();
});

document.getElementById("undo").addEventListener("click", () => {
    if (gameover || !humant || history.length === 0) return;

    const count = history.length >= 2 ? 2 : 1;

    for(let i = 0; i< count; i++) {
        const lastmove = history.pop();
        board[lastmove.index] = EMPTY;
    }

    statuselement.textContent = "Your turn.";

    render();

});


document.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => {
        diff = button.dataset.level;


        document.querySelectorAll("[data-level]").forEach(item =>
            item.classList.remove("selected")
        );

        button.classList.add("selected");
    });

});

render();