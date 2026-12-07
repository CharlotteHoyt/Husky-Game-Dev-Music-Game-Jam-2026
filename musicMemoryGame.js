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
  
document.getElementById("test").textContent = "Music Memory Game JS test successful!";