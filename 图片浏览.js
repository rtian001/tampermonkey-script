// ==UserScript==
// @name         图片浏览2.0
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  try to take over the world!
// @author       You
// @match        https://www.zzife.edu.cn/html/*
// @icon         http://zcc.zzife.edu.cn/ZCGL/static/favicon.ico
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    var imgdom = document.querySelector('.artcon');
    pictureViewer(imgdom);

    function pictureViewer(dom) {
        var domimgs = imgdom.querySelectorAll('img');
        var viewer = document.createElement('div');
        viewer.className = 'pictureviewer';
        var htmlstr = '<div class="frame"><div class="pre"><span>«</span></div><div class="imgframe"><img src=""></div><div class="next"><span>»</span></div><div class="close"></div></div><div class="imglist"></div>';
        htmlstr += '<style>.pictureviewer {width:100vw;height:100vh;background:rgba(0,0,0,0.9);z-index:99999;position:fixed;left:0;top:0;display:none;flex-direction:column;}.frame {height:calc(100vh - 85px);width:100vw;display:flex;}.imglist {width:100vw;height:85px;border-top:2px solid #999;display:flex;justify-content:center;}.pre,.next {height:100px;line-height:90px;cursor:pointer;flex:1 0 50px;color:rgba(255,255,255,0.3);font-size:60pt;display:flex;align-self:center;text-align:center;user-select:none;justify-content:center;background:rgba(255,255,255,0.1);}.imgframe {margin:10px;max-width:90vw;display:flex;justify-content:center;align-items:center;user-select:none;}.imgframe>img {max-width:100%;max-height:100%;transition:all 0.3s ease;display:block;box-sizing:border-box;border:5px solid rgba(255,255,255,0.3);border-radius:5px;}.imglist>.img {max-height:80px;max-width:80px;display:flex;user-select:none;transition:all 0.2s ease;margin:2px;align-items:flex-start;}.imglist>div>img {opacity:0.5;max-height:80px;width:100%;display:block;box-sizing:border-box;border-radius:3px;border:2px solid transparent;}.imglist>div>img.active {border-color:#f63;border-color:#f63;opacity:1;}.close {width:50px;height:50px;position:absolute;right:20px;top:0;text-align:center;line-height:50px;font-size:30px;color:rgba(255,255,255,0.1);user-select:none;cursor:pointer;}.close::after {content:"X";}</style>';
        viewer.innerHTML = htmlstr;
        document.body.appendChild(viewer);
        var imglist = viewer.querySelector('.imglist');
        var imgframe = viewer.querySelector('.imgframe>img');
        imglist.index = 0;
        imgframe.src = domimgs[0].src;
        domimgs.forEach((img, i) => {
            img.index = i;
            let div = document.createElement('div');
            div.className = 'img';
            var image = document.createElement('img');
            image.index = i;
            image.src = img.src;
            div.appendChild(image);
            imglist.appendChild(div);
        });
        var imgs = imglist.querySelectorAll('img');
        imgs[0].classList.add('active');
        var pre = viewer.querySelector('.pre');
        var next = viewer.querySelector('.next');
        var eclose = viewer.querySelector('.close');
        pre.onclick = () => {
            let n = imglist.index || 0;
            n--;
            if (n < 0) return;
            imgs[n + 1].classList.remove('active');
            imgs[n].classList.add('active');
            // imgframe.style.opacity = '0';
            imgframe.src = imgs[n].src;
            imglist.index = imgs[n].index;
            // setTimeout(() => { imgframe.style.opacity = '1'; }, 100);
        };
        next.onclick = () => {
            let n = imglist.index || 0;
            n++;
            if (n >= imgs.length) return;
            imgs[n - 1].classList.remove('active');
            imgs[n].classList.add('active');
            // imgframe.style.opacity = '0';
            imgframe.src = imgs[n].src;
            imglist.index = imgs[n].index;
            // setTimeout(() => { imgframe.style.opacity = '1'; }, 100);
        };
        eclose.onclick = () => {
            viewer.style.display = 'none';
        };
        imgdom.onclick = ev => {
            let ele = ev.target;
            if (ele.tagName != 'IMG') return;
            ev.stopPropagation();
            ev.preventDefault();
            viewer.style.display = 'flex';
            imgframe.src = ele.src;
            let n = imglist.index || 0;
            imgs[n].classList.remove('active');
            imgs[ele.index].classList.add('active');
            imglist.index = ele.index;
        };
        imglist.onclick = ev => {
            let ele = ev.target;
            if (ele.tagName != 'IMG') return;
            imgframe.src = ele.src;
            let n = imglist.index || 0;
            imgs[n].classList.remove('active');
            ele.classList.add('active');
            imglist.index = ele.index;
        };
    }
    // Your code here...
})();
