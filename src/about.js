function about() {
    const p = document.createElement('p');
    const h1 = document.createElement('h1');
    const body = document.querySelector('#content');
    p.textContent = "We sell food";
    h1.textContent = 'ABOUT';
    body.appendChild(h1);
    body.appendChild(p);
}

export {about};