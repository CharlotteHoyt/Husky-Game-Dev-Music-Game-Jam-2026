document.getElementById("test").textContent = "Music Memory Game JS test successful!";

// 1 = Flute
// 2 = Maracas
// 3 = Piano
// 4 = Flute


// FIRST ATTEMPT:

// start.addEventListener('click', function() {
//     console.log("start clicked");
//     playGame();
// });

// let noErrors = true;
// let rounds = 0;

// let sequence = [];
// let userSequence = [];

// function getRandomInt(min, max) {
//     min = Math.ceil(min);
//     max = Math.ceil(max);
//     return Math.floor(Math.random() * (max - min + 1)) + min; 
// }

// function pickRandomInstrument() {
//     return getRandomInt(1, 4);
// }

// let instrumentChoice = pickRandomInstrument();

// let fluteClick = false;
// let maracasClick = false;
// let pianoClick = false;
// let violinClick = false;

// function resetClicks() {
//     fluteClick = false;
//     maracasClick = false;
//     pianoClick = false;
//     violinClick = false;
// }

// flute.addEventListener('click', function() {
//     fluteClick = true;
// });

// maracas.addEventListener('click', function() {
//     maracasClick = true;
// });

// piano.addEventListener('click', function() {
//     pianoClick = true;
// });

// violin.addEventListener('click', function() {
//     violinClick = true;
// });

// function getUserClick() {
//     if (fluteClick) {
//         return 1;  
//     }

//     if (maracasClick) {
//         return 2;
//     }

//     if (pianoClick) {
//         return 3; 
//     }

//     if (violinClick) {
//         return 4;
//     }
// }

// function sequencesMatch(sequence, userSequence) {
//     if (sequence.length != userSequence.length) {
//         return false;
//     }

//     for (let i = 0; i < sequence.length; i++) {
//         if (sequence[i] != userSequence[i]) {
//             return false
//         }
//     }

//     return true;

//     // return sequence.every((value, index) => value === userSequence[index]);
// }

// function playGame() {
//     if (noErrors) {
//         instrumentChoice = pickRandomInstrument();
//         sequence.push(instrumentChoice);
//         console.log(instrumentChoice);

//         // for (let i = 0; i < sequence.length; i++) {
//         //     userSequence.push(getUserClick());
//         // }

//         userSequence.push(getUserClick());

//         console.log("sequence length: " + sequence.length);
//         console.log("user sequence length: " + userSequence.length);

//         if (sequencesMatch) {
//             console.log("sequences matched");
//             rounds++;
//         } else {
//             noErrors = false;
//         } 

//         resetClicks();
//     }
// }









// SECOND ATTEMPT:

start.addEventListener('click', function() {
    console.log("start clicked");
    playGame();
});

let noErrors = true;
let rounds = 0;

let sequence = [];
let userSequence = [];

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.ceil(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; 
}

function pickRandomInstrument() {
    return getRandomInt(1, 4);
}

let instrumentChoice = pickRandomInstrument();

flute.addEventListener('click', function() {
    userSequence.push(1);
    checkForErrors();
});

maracas.addEventListener('click', function() {
    userSequence.push(2);
    checkForErrors();
});

piano.addEventListener('click', function() {
    userSequence.push(3);
    checkForErrors();
});

violin.addEventListener('click', function() {
    userSequence.push(4);
    checkForErrors();
});

function sequencesMatch(sequence, userSequence) {
    if (sequence.length != userSequence.length) {
        return false;
    }

    // for (let i = 0; i < sequence.length; i++) {
    //     if (sequence[i] != userSequence[i]) {
    //         return false
    //     }
    // }

    // return true;

    return sequence.every((value, index) => value === userSequence[index]);
}   

function checkForErrors() {
    if (sequencesMatch(sequence, userSequence)) {
        console.log("sequences matched");
        rounds++;
        noErrors = true; // ADDED
        playGame();
    } else {
        noErrors = false;
    } 
}

function pickAndPushInstrument() {
    instrumentChoice = pickRandomInstrument();
    sequence.push(instrumentChoice);
    console.log(instrumentChoice);
}

function playGame() {
    // while (noErrors) {
    //     pickAndPushInstrument();

    //     console.log("sequence length: " + sequence.length);
    //     console.log("user sequence length: " + userSequence.length);

    //     checkForErrors();
    // }

    console.log("in play game");

    console.log("no errors: " + noErrors);

    if (noErrors) {
        console.log("in no errors");

        noErrors = false; // ADDED  

        pickAndPushInstrument();

        console.log("sequence length: " + sequence.length);
        console.log("user sequence length: " + userSequence.length);

        checkForErrors();
        //playGame();
    }
}