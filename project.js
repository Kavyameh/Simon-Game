
let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;

let btns = ["yellow", "red", "purple", "green"];

let heading = document.querySelector("#myheading");
let allBtns = document.querySelectorAll(".btn");

function startGame() {
    if (!started) {
        started = true;
        levelUp();
    }
}

// Laptop keyboard start
document.addEventListener("keydown", function () {
    startGame();
});

// Mobile and laptop heading tap start
heading.addEventListener("click", startGame);

function gameFlash(btn) {
    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 450);
}

function userFlash(btn) {
    btn.classList.add("userFlash");

    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;

    heading.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randomIdx];

    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        heading.innerHTML =
            `Game Over! Your score was <b>${level}</b><br>Tap anywhere or press any key to restart.`;

        document.body.style.backgroundColor = "red";

        setTimeout(function () {
            document.body.style.backgroundColor = "black";
        }, 150);

        reset();
    }
}

function btnPress() {
    if (!started) return;

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
