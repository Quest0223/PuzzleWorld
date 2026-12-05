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
    easy: {rows: 8, colm:8, 
    
}