function menu() {
    const h1 = document.createElement('h1');
    h1.textContent = 'MENU';
    const ol = document.createElement('ol');
    let arr = ['Honey Tea', 'Toast and Jam', 'Fresh Fruit', 'Pancakes', 'French Toast'];
    for (let item of arr) {
        let li = document.createElement('li');
        li.textContent = item;
        ol.appendChild(li);
    }
    const body = document.querySelector('#content');
    body.appendChild(h1);
    body.appendChild(ol);
}

export {menu};