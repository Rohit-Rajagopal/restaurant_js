import restaurantImg from './restaurant.jpg';

function home() {
    const h1 = document.createElement('h1');
    h1.textContent = "Peak";
    const p = document.createElement('p');
    p.textContent = "Its so peak";
    const img = document.createElement('img');
    img.setAttribute('src', restaurantImg);
    const body = document.querySelector('#content');
    body.appendChild(h1);
    body.appendChild(p);
    body.appendChild(img);
}

export {home};