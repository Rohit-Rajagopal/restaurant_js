import {home} from './page-load.js';
import {about} from './about.js';
import {menu} from './menu.js'

const content = document.querySelector('#content');
const navbar = document.querySelector('.navbar');
navbar.addEventListener("click", (e) => {
    if (e.target.nodeName == 'BUTTON') {
        content.innerHTML = '';
        switch (e.target.textContent) {
            case 'HOME':
                home();
                break;
            case 'ABOUT':
                about();
                break;
            case 'MENU':
                menu();
                break;
        }
    }
});

home();