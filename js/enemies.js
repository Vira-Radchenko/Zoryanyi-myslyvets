"use strict";

// ===== Вороги =====
// Кожен ворог — це об'єкт з даними (здоров'я, очки) і div на сторінці (el).
// У масиві enemies лежать лише живі вороги: збитого ворога з масиву видаляємо.

let layer = document.getElementById("enemies"); // шар, де лежать вороги і кристали
let enemies = []; // живі вороги поточного рівня
let timer;        // id таймера атак (setInterval)
let turn = 0;     // чия черга атакувати

// створити ворога за описом з рівня: { type: "ufo", x: 30, y: 46 }
function addEnemy(data) {
    let info = TYPES[data.type];
    let hp = info.hp + (state.lap - 1) * BONUS; // на 2-му колі +2, на 3-му +4…

    let el = document.createElement("div");
    el.className = "enemy " + data.type;
    el.style.left = data.x + "%";
    el.style.top = data.y + "%";
    el.innerHTML = '<div class="hp"><div class="hp-fill"></div><span class="hp-text"></span></div>' +
        '<img src="img/enemies/' + data.type + '.webp" alt="ворог">';
    layer.append(el);

    let enemy = {
        hp: hp,
        max: hp,
        score: info.score,
        el: el
    };
    drawBar(enemy);
    enemies.push(enemy);
}

// створити всіх ворогів рівня
function spawn(index) {
    clear();
    for (const data of levels[index].enemies) {
        addEnemy(data);
    }
}

// очистити шар: зникають і вороги, і кристали, що лежать на ньому
function clear() {
    layer.innerHTML = "";
    enemies = [];
}

