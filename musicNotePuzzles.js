document.getElementById("test").textContent = "Music Note Puzzles JS test successful!";

const puzzles = [
    ["You might give this place a poor review", "assets/badCafe.png", "BADCAFE"],
    ["Something a toddler might call a hive", "assets/beeCage.png", "BEECAGE"],
    ["A step in a recipe", "assets/addEgg.png", "ADDEGG"],
    ["Don't go to the airport without it", "assets/baggage.png", "BAGGAGE"],
    ["Something a bunny would eat", "assets/cabbage.png", "CABBAGE"],
    ["Many of these make up a bracelet", "assets/bead.png", "BEAD"],
    ["Something that increases once a year", "assets/age.png", "AGE"],
    ["This wouldn't smell good", "assets/agedEgg.png", "AGEDEGG"],
    ["Coffee without the kick", "assets/decaf.png", "DECAF"],
    ["What cut flowers are bound to be", "assets/dead.png", "DEAD"],
    ["10 years", "assets/decade.png", "DECADE"],
    ["The first name of the first programmer and the last name of someone she worked closely with", "assets/adaBabbage.png", "ADABABBAGE"],
    ["A short version of a word synonymous with great", "assets/fab.png", "FAB"],
    ["Something that might have your name on it", "assets/badge.png", "BADGE"],
    ["A playing card", "assets/ace.png", "ACE"],
    ["A gym membership might have this", "assets/fee.png", "FEE"],
    ["Not good", "assets/bad.png", "BAD"]
]

let score = document.getElementById('score');
let correctPuzzles = 0;
let prompt = document.getElementById('prompt');
let puzzle = document.getElementById('puzzle');
let submit = document.getElementById('submit');
let puzzleAnswer = document.getElementById('puzzleAnswer');

let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
let puzzleSubmitted = false;

document.addEventListener("DOMContentLoaded", () => {
    getPuzzle(randPuzzle);
    playGame();
});

submit.addEventListener("click", () => {
    let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
    if (formattedPuzzleAnswer == puzzles[randPuzzle][2]) {
        correctPuzzles++;
        let scoreLabel = "Score: "
        score.textContent = scoreLabel + correctPuzzles;
    }

    randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
    getPuzzle(randPuzzle);
});

function getPuzzle(randPuzzle) {

    puzzleSubmitted = false;

    puzzleAnswer.value = "";
    // puzzleAnswer.focus();

    prompt.textContent = puzzles[randPuzzle][0];
    document.getElementById("puzzle").src = puzzles[randPuzzle][1];
}
