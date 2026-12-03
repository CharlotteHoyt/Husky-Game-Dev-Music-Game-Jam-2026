document.getElementById("test").textContent = "Music Note Puzzles JS test successful!";

const puzzles = [
    ["You might give this place a poor review", "assets/badCafe.png"],
    ["Something a toddler might call a hive", "assets/beeCage.png"],
    ["A step in a recipe", "assets/addEgg.png"],
    ["Don't go to the airport without it", "assets/baggage.png"],
    ["Something a bunny would eat", "assets/cabbage.png"],
    ["Many of these make up a bracelet", "assets/bead.png"],
    ["Something that increases once a year", "assets/age.png"],
    ["This wouldn't smell good", "assets/agedEgg.png"],
    ["Coffee without the kick", "assets/decaf.png"],
    ["What cut flowers are bound to be", "assets/dead.png"],
    ["10 years", "assets/decade.png"],
    ["The first name of the first programmer and the last name of someone she worked closely with", "assets/adaBabbage.png"],
    ["A short version of a word synonymous with great", "assets/fab.png"],
    ["Something that might have your name on it", "assets/badge.png"],
    ["A playing card", "assets/ace.png"],
    ["A gym membership might have this", "assets/fee.png"],
    ["Not good", "assets/bad.png"]
]

let prompt = document.getElementById('prompt');
let puzzle = document.getElementById('puzzle');
let submit = document.getElementById('submit');

submit.addEventListener('click', function() {
    let randPuzzle = Math.floor(Math.random() * (puzzles.length + 1))
    prompt.textContent = puzzles[randPuzzle][0];
    document.getElementById("puzzle").src = puzzles[randPuzzle][1];
});