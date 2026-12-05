document.getElementById("test").textContent = "Music Note Puzzles JS test successful!";

// const puzzles = [
//     ["You might give this place a poor review", "assets/badCafe.png", "BADCAFE"],
//     ["Something a toddler might call a hive", "assets/beeCage.png", "BEECAGE"],
//     ["A step in a recipe", "assets/addEgg.png", "ADDEGG"],
//     ["Don't go to the airport without it", "assets/baggage.png", "BAGGAGE"],
//     ["Something a bunny would eat", "assets/cabbage.png", "CABBAGE"],
//     ["Many of these make up a bracelet", "assets/bead.png", "BEAD"],
//     ["Something that increases once a year", "assets/age.png", "AGE"],
//     ["This wouldn't smell good", "assets/agedEgg.png", "AGEDEGG"],
//     ["Coffee without the kick", "assets/decaf.png", "DECAF"],
//     ["What cut flowers are bound to be", "assets/dead.png", "DEAD"],
//     ["10 years", "assets/decade.png", "DECADE"],
//     ["The first name of the first programmer and the last name of someone she worked closely with", "assets/adaBabbage.png", "ADABABBAGE"],
//     ["A short version of a word synonymous with great", "assets/fab.png", "FAB"],
//     ["Something that might have your name on it", "assets/badge.png", "BADGE"],
//     ["A playing card", "assets/ace.png", "ACE"],
//     ["A gym membership might have this", "assets/fee.png", "FEE"],
//     ["Not good", "assets/bad.png", "BAD"]
// ]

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

// let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
// let randPuzzle = Math.floor(Math.random() * (puzzles.length));

let puzzleSubmitted = false;
let puzzleNumber;
let puzzlesPlayed = 0;

document.addEventListener("DOMContentLoaded", () => {
    puzzleNumber = getUniquePuzzle();
    // getPuzzle(randPuzzle);
    // playGame();
});

submit.addEventListener("click", () => {
    // let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
    // if (formattedPuzzleAnswer == puzzles[randPuzzle][2]) {
    //     correctPuzzles++;
    //     let scoreLabel = "Score: "
    //     score.textContent = scoreLabel + correctPuzzles;
    // }

    // // randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
    // randPuzzle = Math.floor(Math.random() * (puzzles.length));

    // // randPuzzle = getRandomUniquePuzzle();
    // console.log("randPuzzle=")
    // console.log(randPuzzle)
    // getPuzzle(randPuzzle);

    if (puzzlesPlayed >= 5) {
        prompt.textContent = "5 puzzles played, game over!"
        document.getElementById('puzzle').style.display = 'none';
        document.getElementById('submit').style.display = 'none';
        document.getElementById('puzzleAnswer').style.display = 'none';
    } else {
        puzzlesPlayed++;
        
        let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
        if (formattedPuzzleAnswer == puzzles[puzzleNumber][2]) {
            correctPuzzles++;
            let scoreLabel = "Score: "
            score.textContent = scoreLabel + correctPuzzles;
        }

        puzzleNumber = getUniquePuzzle();
    }

    // if (puzzlesPlayed <= 5) {
    //     let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
    //     if (formattedPuzzleAnswer == puzzles[puzzleNumber][2]) {
    //         correctPuzzles++;
    //         let scoreLabel = "Score: "
    //         score.textContent = scoreLabel + correctPuzzles;
    //     }

    //     puzzleNumber = getUniquePuzzle();
    // } else {
    //     prompt.textContent = "5 puzzles played, game over!"
    //     document.getElementById('puzzle').style.display = 'none';
    //     document.getElementById('submit').style.display = 'none';
    //     document.getElementById('puzzleAnswer').style.display = 'none';
    // }

    // let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
    // if (formattedPuzzleAnswer == puzzles[puzzleNumber][2]) {
    //     correctPuzzles++;
    //     let scoreLabel = "Score: "
    //     score.textContent = scoreLabel + correctPuzzles;
    // }

    // puzzleNumber = getUniquePuzzle();
});

// function getRandomUniquePuzzle() {
//     let randomPuzzleNumber = Math.floor(Math.random() * (puzzles.length));

//     if (puzzles[randomPuzzleNumber][3] == true) {
//         getRandomUniquePuzzle();
//     }
    
//     return randomPuzzleNumber;
// }

function getUniquePuzzle() {
    // puzzlesPlayed++;

    let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));

    while (puzzles[randPuzzle][3] == true) {
        randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
    }

    puzzles[randPuzzle][3] = true;
    puzzleSubmitted = false;
    puzzleAnswer.value = "";

    prompt.textContent = puzzles[randPuzzle][0];
    document.getElementById("puzzle").src = puzzles[randPuzzle][1];

    return randPuzzle;
}

function getPuzzle(randPuzzle) {
    while (puzzles[randPuzzle][3] == true) {
        randPuzzle = Math.floor(Math.random() * (puzzles.length));
    }

    puzzles[randPuzzle][3] = true;
    puzzleSubmitted = false;
    puzzleAnswer.value = "";

    prompt.textContent = puzzles[randPuzzle][0];
    document.getElementById("puzzle").src = puzzles[randPuzzle][1];

    // if (puzzles[randPuzzle][3] == false) {
    //     puzzles[randPuzzle][3] = true;
    //     puzzleSubmitted = false;
    //     puzzleAnswer.value = "";

    //     prompt.textContent = puzzles[randPuzzle][0];
    //     document.getElementById("puzzle").src = puzzles[randPuzzle][1];
    // } else {
    //     // randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
    //     randPuzzle = Math.floor(Math.random() * (puzzles.length));
    //     getPuzzle(randPuzzle);
    // }


    // puzzleSubmitted = false;

    // puzzleAnswer.value = "";
    // // puzzleAnswer.focus();

    // prompt.textContent = puzzles[randPuzzle][0];
    // document.getElementById("puzzle").src = puzzles[randPuzzle][1];
}
