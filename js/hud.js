"use strict";

let hpFill = document.getElementById("hpFill");
let hpText = document.getElementById("hpText");
let gemText = document.getElementById("gemText");
let scoreText = document.getElementById("scoreText");
let lvlName = document.getElementById("lvlName");
let leftText = document.getElementById("leftText");

function drawHud() {
    hpFill.style.width = state.hp / MAX_HP * 100 + "%";
    hpText.textContent = state.hp + "/" + MAX_HP;
    gemText.textContent = state.gems;
    scoreText.textContent = state.score;
    lvlName.textContent = levels[state.lvl].name;
    leftText.textContent = "Коло " + state.lap + " · Ворогів: " + enemies.length;
}

onState.subscribe(drawHud);
onLevel.subscribe(drawHud);