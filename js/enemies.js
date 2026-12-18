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

// смужка життя: ширина і текст «3/4»
function drawBar(enemy) {
    enemy.el.querySelector(".hp-fill").style.width = enemy.hp / enemy.max * 100 + "%";
    enemy.el.querySelector(".hp-text").textContent = enemy.hp + "/" + enemy.max;
}

// знайти живого ворога за його div (для кліку); немає — undefined
function getEnemy(el) {
    for (const enemy of enemies) {
        if (enemy.el === el) {
            return enemy;
        }
    }
}

// влучання: мінус 1 здоров'я; x, y — точка кліку
function hit(enemy, x, y) {
    enemy.hp -= 1;
    drawBar(enemy);
    popup(x + "px", y + "px", "-1", "#ffd84a"); // цифра урону підлітає вгору

    // картинка на мить яскравішає
    enemy.el.classList.add("hit");
    setTimeout(function () {
        enemy.el.classList.remove("hit");
    }, 100);

    onHit.broadcast();
    if (enemy.hp === 0) {
        kill(enemy, x, y);
    }
}

// ворога знищено: вибух, очки (кристал кидає crystals.js через Observer)
function kill(enemy, x, y) {
    enemies.splice(enemies.indexOf(enemy), 1); // прибрати з масиву живих
    enemy.el.classList.add("dead");
    boom(x, y);
    state.score += enemy.score;

    setTimeout(function () {
        enemy.el.remove(); // анімація зникнення вже закінчилась
    }, 500);

    onKill.broadcast(enemy);
    onState.broadcast();
}
// ===== Атаки ворогів =====

// раз на 2 секунди один з живих ворогів б'є по кораблю
function startAtk() {
    timer = setInterval(attack, 2000);
}

function stopAtk() {
    clearInterval(timer);
}

// наступний живий ворог по колу атакує
function attack() {
    turn = (turn + 1) % enemies.length;
    let enemy = enemies[turn];

    enemy.el.classList.add("attack");
    setTimeout(function () {
        enemy.el.classList.remove("attack");
    }, 400);
    hurt(DMG);
}

