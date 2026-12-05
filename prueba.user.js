// ==UserScript==
// @name Boton Flotante
// @version 1.0
// @match *://*/*
// @grant none
// ==/UserScript==

(function() {

const btn = document.createElement('button');

btn.innerHTML = '🚀';

btn.style.position = 'fixed';
btn.style.bottom = '20px';
btn.style.right = '20px';
btn.style.width = '70px';
btn.style.height = '70px';
btn.style.borderRadius = '50%';
btn.style.border = 'none';
btn.style.background = 'red';
btn.style.color = 'white';
btn.style.fontSize = '30px';
btn.style.zIndex = '999999';

btn.onclick = function() {
    alert('Hola Odeth 🚀');
};

document.body.appendChild(btn);

})();
