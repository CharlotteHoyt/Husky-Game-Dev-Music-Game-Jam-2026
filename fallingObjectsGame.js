// var points = 0;
// var color = "blue";

// function getRandom(min, max) {
//     return Math.round(Math.random() * (max - min) + min);
// }

// function setBG() {
//     if (Math.round(Math.random())) {
//         return "assets/record.png";
//     } else {
//         return "assets/brokenRecord.png";
//     }
// }

// function dropBox() {
//     var length = getRandom(100, ($(".game").width() - 100));
//     var velocity = getRandom(800, 10000);
//     var size = getRandom(50, 150);
//     var thisBox = $("<div/>", {
//         class: "box",
//         style: "width:" + size + "px; height:" + size + "px; left:" + length + "px; transition: transform " + velocity + "ms linear;" 
//     });

//     thisBox.data("test", Math.round(Math.random()));
//     if (thisBox.data("test")) {
//         thisBox.css({"background": "url('assets/record.png')", "background-size":"contain"});
//     } else {
//         thisBox.css({"background": "url('assets/brokenRecord.png')", "background-size":"contain"});
//     }

//     $(".game").append(thisBox);

//     setTimeout(function() {
//         thisBox.addClass("move");
//     }, getRandom(0, 5000));

//     thisBox.one("webkitTransitionEnd otransitionend OTransitionEnd msTransitionEnd transitionend", 
//                 function(event) {
//                 $(this).remove();
//     });
// }

// for (i = 0; i < 10; i++) {
//     dropBox();
// }

// $(document).on('click', '.box', function() {
//     if($(this).data("test")) {
//         points += 1;
//     } else {
//         points -= 1;
//     }

//     /*$(document).ready(function() {
//         $(".pointScore").html(points);
//     });*/

//     /*$(".pointScore").html(points);*/

//     $("#pointScore").html("Score: " + points);
//     $(this).remove();

// });

// /*function fallingObjectsDisplayEndScreen() {
//     document.getElementById('fallingObjectsGameOver').style.display = 'block';
//     let finalScore = pointScore;
//     document.getElementById('fallingObjectsScore') = finalScore;
//     document.getElementById('fallingObjectsScore').style.display = 'block';

//     document.getElementById('timer').style.display = 'none';
//     document.getElementById('pointScore').style.display = 'none';
// }*/

// var runGame = setInterval(function() {
//     console.log("in run game");
//     for (i = 0; i < 10; i++) {
//         dropBox();
//     }
// }, 5000); 

// function countdown() {
//     var seconds = 45;
//     function tick() {
//         var timer = document.getElementById("timer");
//         seconds--;
//         timer.innerHTML = "Time Left: " + (seconds < 10 ? "0" : "") + String(seconds) + "S";
//         if (seconds > 0) {
//             setTimeout(tick, 1000);
//             // draw(); 
//             // update();
//         } else {
//             alert("Game Over!");
//             /*fallingObjectsDisplayEndScreen()*/
//             clearInterval(runGame);
//         }
//     }

//     tick();
// }

// countdown();


// ~~~~~~~

startGame.addEventListener('click', function() {
    startGame.disabled = true;
    startGame.style.opacity = "0.5";

    var points = 0;
    var color = "blue";

    function getRandom(min, max) {
        return Math.round(Math.random() * (max - min) + min);
    }

    function setBG() {
        if (Math.round(Math.random())) {
            return "assets/record.png";
        } else {
            return "assets/brokenRecord.png";
        }
    }

    function dropBox() {
        var length = getRandom(100, ($(".game").width() - 100));
        var velocity = getRandom(800, 10000);
        var size = getRandom(50, 150);
        var thisBox = $("<div/>", {
            class: "box",
            style: "width:" + size + "px; height:" + size + "px; left:" + length + "px; transition: transform " + velocity + "ms linear;" 
        });

        thisBox.data("test", Math.round(Math.random()));
        if (thisBox.data("test")) {
            thisBox.css({"background": "url('assets/record.png')", "background-size":"contain"});
        } else {
            thisBox.css({"background": "url('assets/brokenRecord.png')", "background-size":"contain"});
        }

        $(".game").append(thisBox);

        setTimeout(function() {
            thisBox.addClass("move");
        }, getRandom(0, 5000));

        thisBox.one("webkitTransitionEnd otransitionend OTransitionEnd msTransitionEnd transitionend", 
                    function(event) {
                    $(this).remove();
        });
    }

    for (i = 0; i < 10; i++) {
        dropBox();
    }

    $(document).on('click', '.box', function() {
        if($(this).data("test")) {
            points += 1;
        } else {
            points -= 1;
        }

        /*$(document).ready(function() {
            $(".pointScore").html(points);
        });*/

        /*$(".pointScore").html(points);*/

        $("#pointScore").html("Score: " + points);
        $(this).remove();

    });

    /*function fallingObjectsDisplayEndScreen() {
        document.getElementById('fallingObjectsGameOver').style.display = 'block';
        let finalScore = pointScore;
        document.getElementById('fallingObjectsScore') = finalScore;
        document.getElementById('fallingObjectsScore').style.display = 'block';

        document.getElementById('timer').style.display = 'none';
        document.getElementById('pointScore').style.display = 'none';
    }*/

    var runGame = setInterval(function() {
        console.log("in run game");
        for (i = 0; i < 10; i++) {
            dropBox();
        }
    }, 5000); 

    function countdown() {
        var seconds = 5;
        function tick() {
            var timer = document.getElementById("timer");
            seconds--;
            timer.innerHTML = "Time Left: " + (seconds < 10 ? "0" : "") + String(seconds) + "S";
            if (seconds > 0) {
                setTimeout(tick, 1000);
                // draw(); 
                // update();
            } else {
                document.getElementById('game').style.display = 'none';
                document.getElementById('fallingObjectsGameOver').style.display = 'block';
                document.getElementById('fallingObjectsScore').style.display = 'block';

                let gameOverScore = document.getElementById('fallingObjectsScore');
                gameOverScore.textContent = "Score: " + score;

                // alert("Game Over!");
                /*fallingObjectsDisplayEndScreen()*/
                // clearInterval(runGame);
            }
        }

        tick();
    }

    countdown();
}, { once: true });