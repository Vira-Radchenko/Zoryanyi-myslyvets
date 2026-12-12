"use strict";

function Observer() {
    this.list = [];

   this.subscribe = function (callback) {
        this.list.push(callback);
    };

   this.broadcast = function (data) {
        for (let i = 0; i < this.list.length; i += 1) {
            this.list[i](data);
        }
    };
}

const onShot = new Observer();  
const onHit = new Observer();   
const onKill = new Observer();  
const onHurt = new Observer();  
const onState = new Observer(); 
const onLevel = new Observer(); 
const onPause = new Observer(); 
const onLose = new Observer();  
const onMenu = new Observer();  
