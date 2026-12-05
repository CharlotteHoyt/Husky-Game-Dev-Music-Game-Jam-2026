let puzzles = [
    ["You might give this place a poor review", "assets/badCafe.png", "BADCAFE", false],
    ["Something a toddler might call a hive", "assets/beeCage.png", "BEECAGE", false],
    ["A step in a recipe", "assets/addEgg.png", "ADDEGG", false],
    ["Don't go to the airport without it", "assets/baggage.png", "BAGGAGE", false],
    ["Something a bunny would eat", "assets/cabbage.png", "CABBAGE", false],
    ["Many of these make up a bracelet", "assets/bead.png", "BEAD", false],
    ["Something that increases once a year", "assets/age.png", "AGE", false],
    ["This wouldn't smell good", "assets/agedEgg.png", "AGEDEGG", false],
    ["Coffee without the kick", "assets/decaf.png", "DECAF", false],
    ["What cut flowers are bound to be", "assets/dead.png", "DEAD", false],
    ["10 years", "assets/decade.png", "DECADE", false],
    ["The first name of the first programmer and the last name of someone she worked closely with", "assets/adaBabbage.png", "ADABABBAGE", false],
    ["A short version of a word synonymous with great", "assets/fab.png", "FAB", false],
    ["Something that might have your name on it", "assets/badge.png", "BADGE", false],
    ["A playing card", "assets/ace.png", "ACE", false],
    ["A gym membership might have this", "assets/fee.png", "FEE", false],
    ["Not good", "assets/bad.png", "BAD", false]
]

let score = document.getElementById('score');
let correctPuzzles = 0;
let prompt = document.getElementById('prompt');
let puzzle = document.getElementById('puzzle');
let submit = document.getElementById('submit');
let puzzleAnswer = document.getElementById('puzzleAnswer');
let puzzleSubmitted = false;
let puzzleNumber;
let puzzlesPlayed = 0;

document.addEventListener("DOMContentLoaded", () => {
    puzzleNumber = getUniquePuzzle();
    console.log("puzzles.length= " + puzzles.length);
});

function displayEndScreen() {
    document.getElementById('gameOver').style.display = 'block';
    document.getElementById('prompt').style.display = 'none';
    document.getElementById('puzzle').style.display = 'none';
    document.getElementById('submit').style.display = 'none';
    document.getElementById('puzzleAnswer').style.display = 'none';
}

function getUniquePuzzle() {
    if (puzzlesPlayed >= 5) {
        displayEndScreen();
        // prompt.textContent = "5 puzzles played, game over!"
        // document.getElementById('puzzle').style.display = 'none';
        // document.getElementById('submit').style.display = 'none';
        // document.getElementById('puzzleAnswer').style.display = 'none';
    }

    // let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
    let randPuzzle = Math.floor(Math.random() * puzzles.length);
    let checkedPuzzles = 1;

    console.log("randPuzzle = " + randPuzzle);

    while (puzzles[randPuzzle][3] == true && checkedPuzzles < puzzles.length) {
        // checkedPuzzles++;
        console.log("randPuzzleInLoop = " + randPuzzle);
        console.log("checkedPuzzles = " + checkedPuzzles);
        // randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
        randPuzzle = Math.floor(Math.random() * puzzles.length);
        checkedPuzzles++;
    }

    if (checkedPuzzles >= puzzles.length) {
        return 0;
    }

    puzzles[randPuzzle][3] = true;
    puzzleSubmitted = false;
    puzzleAnswer.value = "";

    prompt.textContent = puzzles[randPuzzle][0];
    document.getElementById("puzzle").src = puzzles[randPuzzle][1];

    return randPuzzle;
}

submit.addEventListener("click", () => {
    // puzzlesPlayed++;

    if (puzzlesPlayed >= 5) {
        displayEndScreen();
        // prompt.textContent = "5 puzzles played, game over!"
        // document.getElementById('puzzle').style.display = 'none';
        // document.getElementById('submit').style.display = 'none';
        // document.getElementById('puzzleAnswer').style.display = 'none';
    } else {
        puzzlesPlayed++;
        console.log("puzzlesPlayed = " + puzzlesPlayed);

        let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
        if (formattedPuzzleAnswer == puzzles[puzzleNumber][2]) {
            correctPuzzles++;
            console.log("correctPuzzles = " + correctPuzzles);
            let scoreLabel = "Score: "
            score.textContent = scoreLabel + correctPuzzles;
        }

        puzzleNumber = getUniquePuzzle();
    }
});

// function getUniquePuzzle() {
//     let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));

//     while (puzzles[randPuzzle][3] == true) {
//         randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
//     }

//     puzzles[randPuzzle][3] = true;
//     puzzleSubmitted = false;
//     puzzleAnswer.value = "";

//     prompt.textContent = puzzles[randPuzzle][0];
//     document.getElementById("puzzle").src = puzzles[randPuzzle][1];

//     return randPuzzle;
// }

// function getPuzzle(randPuzzle) {
//     while (puzzles[randPuzzle][3] == true) {
//         randPuzzle = Math.floor(Math.random() * (puzzles.length));
//     }

//     puzzles[randPuzzle][3] = true;
//     puzzleSubmitted = false;
//     puzzleAnswer.value = "";

//     prompt.textContent = puzzles[randPuzzle][0];
//     document.getElementById("puzzle").src = puzzles[randPuzzle][1];
// }
