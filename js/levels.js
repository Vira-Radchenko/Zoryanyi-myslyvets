"use strict";

// ===== Типи ворогів =====
// hp — здоров'я (скільки кліків), score — очки за знищення
const TYPES = {
    ufo: { hp: 4, score: 100 },
    fighter: { hp: 3, score: 150 },
    boss: { hp: 20, score: 1000 }
};

const DMG = 8; // скільки корпусу знімає удар будь-якого ворога

