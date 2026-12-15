"use strict";

const MAX_HP = 100; 

let state;           
let next = 0;        
let playing = false; 

let hud = document.getElementById("hud");
let menu = document.getElementById("menu");
let pauseScr = document.getElementById("pauseScr");
let winScr = document.getElementById("winScr");
let winText = document.getElementById("winText");
let loseScr = document.getElementById("loseScr");
let loseText = document.getElementById("loseText");

// сховати всі екрани (у кожного екрана клас overlay)
function hideAll() {
    let screens = document.querySelectorAll(".overlay");
    for (let i = 0; i < screens.length; i += 1) {
        screens[i].classList.add("hidden");
    }
}
function newGame() {
    state = {
        hp: MAX_HP, 
        gems: 0,
        score: 0,
        lvl: 0,     
        lap: 1      
    };
    startLvl(0);
}
function startLvl(index) {
    state.lvl = index;
    showLvl(index);
    spawn(index);
    hideAll();
    hud.classList.remove("hidden");
    playing = true;
    startAtk();
    onLevel.broadcast(index);
}

layer.addEventListener("click", function (event) {
   if (!playing || event.target.classList.contains("crystal")) {
        return;
    }
    fire();
    onShot.broadcast();

    let enemy = getEnemy(event.target);
    if (enemy === undefined) {
        return; 
    }
    hit(enemy, event.clientX, event.clientY);
    if (enemies.length === 0) {
        win();
    }
});
function win() {
    playing = false;
    stopAtk();
    next = state.lvl + 1;
    let text = "Попереду — ";

    if (next === levels.length) {
        next = 0;
        state.lap += 1;
        text = "Коло " + state.lap + "! Вороги міцніші. Попереду — ";
    }

    setTimeout(function () {
        winText.textContent = text + levels[next].name;
        winScr.classList.remove("hidden");
    }, 1500); 
}
function hurt(dmg) {
    state.hp = Math.max(state.hp - dmg, 0); 
    flash();
    popup("12%", "82%", "-" + dmg, "#ff5a5a");
    onHurt.broadcast();
    onState.broadcast();

    if (state.hp === 0) {
        lose();
    }
}
function lose() {
    playing = false;
    stopAtk();
    clear(); 
    onLose.broadcast();
    setTimeout(function () {
        loseText.textContent = "Рахунок: " + state.score;
        loseScr.classList.remove("hidden");
    }, 800);
}
function pause() {
    if (!playing) {
        return; 
    }
    playing = false;
    stopAtk();
    pauseScr.classList.remove("hidden");
    onPause.broadcast(true);
}function resume() {
    playing = true;
    pauseScr.classList.add("hidden");
    startAtk();
    onPause.broadcast(false);
}function toMenu() {
    playing = false;
    stopAtk();
    clear();
    hideAll();
    hud.classList.add("hidden");
    menu.classList.remove("hidden");
    onMenu.broadcast();
}document.getElementById("newBtn").addEventListener("click", newGame);
document.getElementById("restartBtn").addEventListener("click", newGame);
document.getElementById("nextBtn").addEventListener("click", function () {
    startLvl(next);
});
document.getElementById("pauseBtn").addEventListener("click", pause);
document.getElementById("resumeBtn").addEventListener("click", resume);
document.getElementById("quitBtn").addEventListener("click", toMenu);
document.getElementById("backBtn").addEventListener("click", toMenu);
