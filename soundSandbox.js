let flute = document.getElementById('flute');
let maracas = document.getElementById('maracas');
let piano = document.getElementById('piano');
let violin = document.getElementById('violin');

let fluteAudio = document.getElementById('fluteAudio');
let maracasAudio = document.getElementById('maracasAudio');
let pianoAudio = document.getElementById('pianoAudio');
let violinAudio = document.getElementById('violinAudio');

function playFlute() {
    fluteAudio.loop = false;
    fluteAudio.play();
}

function playMaracas() {
    maracasAudio.loop = false;
    maracasAudio.play();
}

function playPiano() {
    pianoAudio.loop = false;
    pianoAudio.play();
}

function playViolin() {
    violinAudio.loop = false;
    violinAudio.play();
}
