let music = document.getElementById('audio');
let start = document.getElementById('start');

window.addEventListener('DOMContentLoaded', () => {
    music.play().catch((error) => {
        console.log('Autoplay blocked by browser. Waiting for user interaction.');
        
        document.addEventListener('click', () => {
            music.loop = true;
            music.volume = 0.5;
            music.play();
      }, { once: true });
    });
  });

let puzzles = [
    ["Prompt: You might give this place a poor review", "assets/badCafe.png", "BADCAFE", false],
    ["Prompt: Something a toddler might call a hive", "assets/beeCage.png", "BEECAGE", false],
    ["Prompt: A step in a recipe", "assets/addEgg.png", "ADDEGG", false],
    ["Prompt: Don't go to the airport without it", "assets/baggage.png", "BAGGAGE", false],
    ["Prompt: Something a bunny would eat", "assets/cabbage.png", "CABBAGE", false],
    ["Prompt: Many of these make up a bracelet", "assets/bead.png", "BEAD", false],
    ["Prompt: Something that increases once a year", "assets/age.png", "AGE", false],
    ["Prompt: This wouldn't smell good", "assets/agedEgg.png", "AGEDEGG", false],
    ["Prompt: Coffee without the kick", "assets/decaf.png", "DECAF", false],
    ["Prompt: What cut flowers are bound to be", "assets/dead.png", "DEAD", false],
    ["Prompt: 10 years", "assets/decade.png", "DECADE", false],
    ["Prompt: The first name of the first programmer and the last name of someone she worked closely with", "assets/adaBabbage.png", "ADABABBAGE", false],
    ["Prompt: A short version of a word synonymous with great", "assets/fab.png", "FAB", false],
    ["Prompt: Something that might have your name on it", "assets/badge.png", "BADGE", false],
    ["Prompt: A playing card", "assets/ace.png", "ACE", false],
    ["Prompt: A gym membership might have this", "assets/fee.png", "FEE", false],
    ["Prompt: Not good", "assets/bad.png", "BAD", false]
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
    }

    // let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1));
    let randPuzzle = Math.floor(Math.random() * puzzles.length);
    let checkedPuzzles = 1;

    // console.log("randPuzzle = " + randPuzzle);

    while (puzzles[randPuzzle][3] == true && checkedPuzzles < puzzles.length) {
        // console.log("randPuzzleInLoop = " + randPuzzle);
        // console.log("checkedPuzzles = " + checkedPuzzles);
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
    if (puzzlesPlayed > 5) {
        displayEndScreen();
    } else {
        puzzlesPlayed++;
        // console.log("puzzlesPlayed = " + puzzlesPlayed);

        let formattedPuzzleAnswer = puzzleAnswer.value.trim().toUpperCase().replaceAll(' ', '');
        if (formattedPuzzleAnswer == puzzles[puzzleNumber][2]) {
            correctPuzzles++;
           //  console.log("correctPuzzles = " + correctPuzzles);
            let scoreLabel = "Score: "
            score.textContent = scoreLabel + correctPuzzles;
        }

        puzzleNumber = getUniquePuzzle();
    }
});
