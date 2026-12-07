// 1 = Flute
// 2 = Maracas
// 3 = Piano
// 4 = Flute

let music = document.getElementById('audio');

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
    document.getElementById('flute').style.borderColor = "#ff3131";
    document.getElementById('flute').style.boxShadow = "0 0 50px 15px #ff3131";

    setTimeout(() => {
        document.getElementById('flute').style.borderColor = "none";
        document.getElementById('flute').style.boxShadow = "none";
    }, 500);

    userSequence.push(1);
    checkForErrors();
});

maracas.addEventListener('click', function() {
    document.getElementById('maracas').style.borderColor = "#ffc700";
    document.getElementById('maracas').style.boxShadow = "0 0 50px 15px #ffc700";

    setTimeout(() => {
        document.getElementById('maracas').style.borderColor = "none";
        document.getElementById('maracas').style.boxShadow = "none";
    }, 500);

    userSequence.push(2);
    checkForErrors();
});

piano.addEventListener('click', function() {
    document.getElementById('piano').style.borderColor = "#00bf63";
    document.getElementById('piano').style.boxShadow = "0 0 50px 15px #00bf63";

    setTimeout(() => {
        document.getElementById('piano').style.borderColor = "none";
        document.getElementById('piano').style.boxShadow = "none";
    }, 500);

    userSequence.push(3);
    checkForErrors();
});

violin.addEventListener('click', function() {
    document.getElementById('violin').style.borderColor = "#38b6ff";
    document.getElementById('violin').style.boxShadow = "0 0 50px 15px #38b6ff";

    setTimeout(() => {
        document.getElementById('violin').style.borderColor = "none";
        document.getElementById('violin').style.boxShadow = "none";
    }, 500);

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
    if (instrumentChoice == 1) {
        document.getElementById('flute').style.borderColor = "#ff3131";
        document.getElementById('flute').style.boxShadow = "0 0 50px 15px #ff3131";

        setTimeout(() => {
            document.getElementById('flute').style.borderColor = "none";
            document.getElementById('flute').style.boxShadow = "none";
        }, 500);
    } else if (instrumentChoice == 2) {
        document.getElementById('maracas').style.borderColor = "#ffc700";
        document.getElementById('maracas').style.boxShadow = "0 0 50px 15px #ffc700";

        setTimeout(() => {
            document.getElementById('maracas').style.borderColor = "none";
            document.getElementById('maracas').style.boxShadow = "none";
        }, 500);
    } else if (instrumentChoice == 3) {
        document.getElementById('piano').style.borderColor = "#00bf63";
        document.getElementById('piano').style.boxShadow = "0 0 50px 15px #00bf63";

        setTimeout(() => {
            document.getElementById('piano').style.borderColor = "none";
            document.getElementById('piano').style.boxShadow = "none";
        }, 500);
    } else if (instrumentChoice == 4) {
        document.getElementById('violin').style.borderColor = "#38b6ff";
        document.getElementById('violin').style.boxShadow = "0 0 50px 15px #38b6ff";

        setTimeout(() => {
            document.getElementById('violin').style.borderColor = "none";
            document.getElementById('violin').style.boxShadow = "none";
        }, 500);
    }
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
