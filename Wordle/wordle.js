var height = 6; //its the no of guesses
var width = 5; //its the no of alphabet

var row = 0; //current guess or attempt no
var col = 0; //letter for that attempt

var gameover = false;
var wordlist = ["cigar", "rebut","sissy", "humph", "awake", "blush", "focal", "evade", "naval", "serve", "heath", "dwarf", "model", "karma", "stink" , "grade", "quiet", "bench", "abate", "feign", "major", "death", "fresh", "crust", "stool", "colon", "abase", "marry", "react", "batty", "pride", "floss", "helix", "croak", "staff", "paper", "unfed", "whelp", "trawl", "outdo", "adobe", "crazy", "sower", "repay", "digit", "crate", "cluck", "spike", "mimic", "pound", "maxim", "linen", "unmet", "flesh", "booby", "forth", "first", "stand", "belly", "ivory", "seedy", "print", "yearn", "drain","bribe", "stout", "panel", "crass", "flume", "offal", "agree", "error", "swirl", "argue", "bleed", "delta", "flick", "totem", "wooer", "front", "shurb", "parry", "biome", "lapel", "start", "greet", "goner", "golem", "lusty", "loopy",  "round", "audit", "lying", "gamma", "labor", "islet", "civic", "forge", "corny", "moult", "basic", "salad", "agate", "spicy", "spray", "essay", "fjord", "spend", "kebab", "guild", "aback", "motor", "alone", "hatch", "hyper", "thumb", "dowry", "ought", "belch", "dutch", "pilot", "tweet", "tweed", "comet", "jaunt", "haunt", "enema", "steed", "abyss", "growl", "fling", "dozen", "boozy", "erode", "world", "gouge", "click", "brair", "brain", "great", "great", "altar", "pulpy", "blurt", "coast", "duchy", "grain", "rouge","groin","fixer","group","badly","smart","pithy","gaudy","chill","heron","vodka","finer","surer","radio","perch","retch","wrote","write","clock","tilde","store","tilts","prove","bring","solve","cheat","chest","grime","exult","usher","epoch","triad","break","rhino","viral","conic","comic","masse","sonic","viral","trace","using","peach","champ","baton","brake","pluck","craze","crazy","gripe","weary","picky","acute","ferry","aside","tapir","troll","unify","rebus","robot","boost","truss","seige","tiger","banal","canal","camel","slump","crank","gorge","query","drink","favor","abbey","tangy","panic","solar","shire","proxy","point","robot","wince","crime","crimp","knoll","knock","sugar","whack","mount","jerky","could","would","wrung","wrong","light","those","moist","shard","pleat","aloft","skill","elder","frame","purse","humor","pause","ulcer","ultra","robin","cynic","aroma","caulk","dodge","swill","tacit","shake","kitty","pussy","titty","juicy","dodge","vivid","bloke","spill","chant","choke","rupee","nasty","ahead","brine","cloth","sweet","lapse","watch","today","focus","smelt","tease","trace","trade","cater","movie","saute","alloy","allow","renew","thier","slosh","flush","depot","shall","stove","lowly","snout","trope","fewer","shawl","natal","stick","fishy","comma","foray","scare","royal","black","chunk","mince","munch","shame","shake","cheek","ample","flair","foyer","cargo","oxide","plant","olive","inert","heist","shown","zesty","hasty","trash","fella","larva","story","hairy","train","homer","badge","midst","canny","fetus","butch","tipsy","yield","money","delve","being","glass","scrap","album","rajiv","depth","hotty","flood","retro","sever","horny","daddy","hydro","whore","sigma", "modem", "gross", "avian", "greed", "satin", "tonic", "parka", "sniff", "livid", "stark", "trump", "giddy", "reuse", "taboo", "avoid", "quote", "devil", "liken", "gloss", "gayer", "beret", "noise", "gland", "dealt", "sling", "rumor", "opera", "thigh", "tonga", "flare", "wound", "white", "bulky", "etude", "horse", "circa", "paddy", "inbox", "fizzy"]
var guesslist = ["abcde","cigar", "rebut","sissy", "humph", "awake", "blush", "focal", "evade", "naval", "serve", "heath", "dwarf", "model", "karma", "stink" , "grade", "quiet", "bench", "abate", "feign", "major", "death", "fresh", "crust", "stool", "colon", "abase", "marry", "react", "batty", "pride", "floss", "helix", "croak", "staff", "paper", "unfed", "whelp", "trawl", "outdo", "adobe", "crazy", "sower", "repay", "digit", "crate", "cluck", "spike", "mimic", "pound", "maxim", "linen", "unmet", "flesh", "booby", "forth", "first", "stand", "belly", "ivory", "seedy", "print", "yearn", "drain","bribe", "stout", "panel", "crass", "flume", "offal", "agree", "error", "swirl", "argue", "bleed", "delta", "flick", "totem", "wooer", "front", "shurb", "parry", "biome", "lapel", "start", "greet", "goner", "golem", "lusty", "loopy",  "round", "audit", "lying", "gamma", "labor", "islet", "civic", "forge", "corny", "moult", "basic", "salad", "agate", "spicy", "spray", "essay", "fjord", "spend", "kebab", "guild", "aback", "motor", "alone", "hatch", "hyper", "thumb", "dowry", "ought", "belch", "dutch", "pilot", "tweet", "tweed", "comet", "jaunt", "haunt", "enema", "steed", "abyss", "growl", "fling", "dozen", "boozy", "erode", "world", "gouge", "click", "brair", "brain", "great", "great", "altar", "pulpy", "blurt", "coast", "duchy", "grain", "rouge","groin","fixer","group","badly","smart","pithy","gaudy","chill","heron","vodka","finer","surer","radio","perch","retch","wrote","write","clock","tilde","store","tilts","prove","bring","solve","cheat","chest","grime","exult","usher","epoch","triad","break","rhino","viral","conic","comic","masse","sonic","viral","trace","using","peach","champ","baton","brake","pluck","craze","crazy","gripe","weary","picky","acute","ferry","aside","tapir","troll","unify","rebus","robot","boost","truss","seige","tiger","banal","canal","camel","slump","crank","gorge","query","drink","favor","abbey","tangy","panic","solar","shire","proxy","point","robot","wince","crime","crimp","knoll","knock","sugar","whack","mount","jerky","could","would","wrung","wrong","light","those","moist","shard","pleat","aloft","skill","elder","frame","purse","humor","pause","ulcer","ultra","robin","cynic","aroma","caulk","dodge","swill","tacit","shake","kitty","pussy","titty","juicy","dodge","vivid","bloke","spill","chant","choke","rupee","nasty","ahead","brine","cloth","sweet","lapse","watch","today","focus","smelt","tease","trace","trade","cater","movie","saute","alloy","allow","renew","thier","slosh","flush","depot","shall","stove","lowly","snout","trope","fewer","shawl","natal","stick","fishy","comma","foray","scare","royal","black","chunk","mince","munch","shame","shake","cheek","ample","flair","foyer","cargo","oxide","plant","olive","inert","heist","shown","zesty","hasty","trash","fella","larva","story","hairy","train","homer","badge","midst","canny","fetus","butch","tipsy","yield","money","delve","being","glass","scrap","album","rajiv","depth","hotty","flood","retro","sever","horny","daddy","hydro","whore","sigma", "modem", "gross", "avian", "greed", "satin", "tonic", "parka", "sniff", "livid", "stark", "trump", "giddy", "reuse", "taboo", "avoid", "quote", "devil", "liken", "gloss", "gayer", "beret", "noise", "gland", "dealt", "sling", "rumor", "opera", "thigh", "tonga", "flare", "wound", "white", "bulky", "etude", "horse", "circa", "paddy", "inbox", "fizzy", "ablet", "abacus", "albow", "aboil", "brian", "absit", "adult", "aches", "acini", "acnes", "added", "achar", "adbot", "trick", "third", "adios", "adman", "agony", "busty", "lusty", "juicy", "boobs", "anker", "anomy", "annal", "annus", "space", "apace", "arial","arail", "areal", "arena", "joker", "poker", "diddy", "glass", "armed", "asked", "arpen", "asker", "asset", "aster", "astir","atrim", "atmos", "atoms", "atoke", "atake", "atomy", "awise", "warmy", "avise", "exile", "exits", "expel", "poems", "rocky" ]


var word = wordlist[Math.floor(Math.random()*wordlist.length)].toUpperCase();
console.log(word);

window.onload = function() {
    inize();

}
function inize() {
    //creating the board
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++){
            let t = document.createElement("span");
            t.id = r.toString() + "-" + c.toString();
            t.classList.add("t");
            t.innerText = "";
            document.getElementById("board").appendChild(t);

        }
    }

    //creatig the keyboard
    let keyboard = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L", " "],
        ["Enter",  "Z", "X", "C", "V", "B", "N", "M", "⌫"]
    ]
    for (let i = 0; i < keyboard.length; i++) {
        let curR = keyboard[i];
        let keyboardR = document.createElement("div");
        keyboardR.classList.add("keyboardrow");

        for (let j = 0; j < curR.length; j++) {
            let keyt = document.createElement("div");


            let key = curR[j];
            keyt.innerText = key;
            if (key == "Enter") {
                keyt.id = "Enter";
            }
            else if (key == "⌫") {
                keyt.id = "Backspace";
            }
            else if ("A" <= key && key <= "Z") {
                keyt.id = "key" + key;
            }

            keyt.addEventListener("click", pkey);

            if (key == "Enter") {
                keyt.classList.add("enterkeyt");

            } else{
                keyt.classList.add("keytile");
            }

            keyboardR.appendChild(keyt);

        }
        document.body.appendChild(keyboardR);
    }

    document.addEventListener("keyup", (e) => {
        pinput(e);
    })
}

function pkey() {
    e = { "code" : this.id };
    pinput(e);
}

function pinput(e) {
    if (gameover) return;

    if ("keyA" <= e.code && e.code <= "keyZ") {
        if (col < width) {
            let curt = document.getElementById(row.toString() + "-" + col.toString());
            if (curt.innerText == " ") {
                curt.innerText = e.code[3];
                col += 1;
            }
        }
    }
    else if (e.code == "Enter") {
        upt();
    }

    if(!gameover && row == height) {
        gameover = true;

    }

}

function upt() {
    let guess = "";
    document.getElementById("answer").innerText = "";

    for(let c = 0; c < width; c++) {
        let curt = document.getElementById(row.toString() + "-" + col.toString());
        let letter = curt.innerText;
        guess += letter;

    }

    guess = guess.toLowerCase();
    console.log(guess);

    if (!guesslist.includes(guess)) {
        document.getElementById("answer").innerText = "Not Today, Darling."
        return;
    }

    let correct = 0;
    let lettercount = {};
    for (let i = 0; i < word.length; i++) {
        let letter = word[i];

        if(lettercount[letter]) {
            lettercount[letter] += 1;
        }
        else {
            lettercount[letter] = 1;
        }
    }

    console.log(lettercount);

    for (let c = 0; c < width; c++) {
        let curt = document.getElementById(row.toString() + "-" + col.toString());
        let letter = curt.innerText;

        if (word[c] == letter) {
            curt.classList.add("correct");
        
        let keyt = document.getElementById("key" + letter);
        keyt.classList.remove("present");
        keyt.classList.add("correct");
        correct += 1;
        lettercount[letter] -= 1;

}

if (correct == width) {
    gameover = true;

}

}

console.log(lettercount);
for (let c = 0; c < width; c++) {
    let curt = document.getElementById(row.toString() + "-" + col.toString());
    let letter = curt.innerText;

    if(!curt.classList.contains("correct")) {
        if (word.includes(letter) && lettercount[letter] > 0) {
            curt.classList.add("present");

            let keyt = document.getElementById("key" + letter);
            if (!keyt.classList.contains("correct")) {
                keyt.classList.add("present");
            }
            lettercount[letter] -= 1;
        }
        else {
            curt.classList.add("absent");
            let keyt = document.getElementById("key" + letter);
            keyt.classList.add("absent")
        }
    }
}

row += 1 ;
col = 0;

}

