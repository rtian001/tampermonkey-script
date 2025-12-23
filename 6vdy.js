// ==UserScript==
// @name         6v520电影
// @namespace    http://tampermonkey.net/
// @description  try to take over the world!

// @version      1.0
// @license      GPL-3.0
// @author       Rtian
// @match        https://www.6v520.com/*
// @match        https://www.6v520.net/*
// @match        https://www.6vdy.org/*
// @match        https://www.xb6v.org/*
// @match        https://www.hao6v.me/*
// @match        https://www.xb6v.org/*
// @grant        none

// ==/UserScript==


(function() {
    'use strict';
   async function main(){
        document.querySelectorAll('span.hidden~div').forEach(n=>n.style.display="none")
        let nodes=document.querySelectorAll('a[href^="http://www.evewan.com"');
        for(let i=0;i<nodes.length;i++){
            nodes[i].parentElement.style.display='none'
            nodes[i].parentElement.innerHTML='';
        }
    }
async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function delayedLoop() {
    for (let i = 0; i < 5; i++) {
        main();
        await delay(1000);
    }
}

delayedLoop();

})();
