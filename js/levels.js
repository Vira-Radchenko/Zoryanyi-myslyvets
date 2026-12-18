"use strict";

// ===== Типи ворогів =====
// hp — здоров'я (скільки кліків), score — очки за знищення
const TYPES = {
    ufo: { hp: 4, score: 100 },
    fighter: { hp: 3, score: 150 },
    boss: { hp: 20, score: 1000 }
};

const DMG = 8; // скільки корпусу знімає удар будь-якого ворога

// ===== Рівні =====
// x, y — де стоїть ворог, у відсотках від ширини і висоти екрана
const levels = [
    {
        name: "Орбіта Землі",
        enemies: [
            { type: "ufo", x: 30, y: 46 },
            { type: "ufo", x: 64, y: 44 }
        ]
    },
    {
        name: "Астероїдне поле",
        enemies: [
            { type: "ufo", x: 24, y: 50 },
            { type: "fighter", x: 50, y: 36 },
            { type: "ufo", x: 76, y: 50 }
        ]
    },
    {
        name: "Флот прибульців",
        enemies: [
            { type: "fighter", x: 25, y: 48 },
            { type: "boss", x: 50, y: 34 },
            { type: "fighter", x: 75, y: 48 }
        ]
    }
];

const BONUS = 2; // на скільки міцніші вороги на кожному новому колі

// вигляд рівня: JS лише пише номер у data-level, а фон і планету вибирає CSS
function showLvl(index) {
    document.getElementById("game").dataset.level = index;
}
