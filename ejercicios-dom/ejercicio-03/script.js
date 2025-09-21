/* 1.1 Basandote en el array siguiente, crea una lista ul > li 
dinámicamente en el html que imprima cada uno de los paises. */

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

ul = document.createElement('ul')

for (const country of countries) {
    let li = document.createElement('li');
    let text = document.createTextNode(country);
    li.appendChild(text);
    ul.appendChild(li);
}
document.body.appendChild(ul);

//1.2 Elimina el elemento que tenga la clase .fn-remove-me.


let destroy = document.querySelector(".fn-remove-me");

if (destroy) {
	destroy.remove();
}

/* 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
en el div de html con el atributo data-function="printHere". */

const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

ul = document.createElement('ul')
div = document.querySelector('[data-function="printHere"]')

for (const car of cars) {
    let li = document.createElement('li');
    let text = document.createTextNode(car);
    li.appendChild(text);
    ul.appendChild(li);
}
div.appendChild(ul);


/* 1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento
h4 para el titulo y otro elemento img para la imagen. */

const countries2 = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'},
]; 

const container = document.createElement('div');
container.id = 'container';
document.body.appendChild(container);

for (const country of countries2) {
    let div = document.createElement('div');
    let h4 = document.createElement('h4');
    h4.textContent = country.title;
    let img = document.createElement('img');
    img.src = country.imgUrl;
    div.appendChild(h4);
    div.appendChild(img);
    container.appendChild(div);
}

/* 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
elemento de la serie de divs. */

let button = document.createElement('button');
button.textContent = 'Eliminar Último Div';
document.body.appendChild(button);

button.addEventListener('click', () => {
    container.lastElementChild?.remove();
}); 

/* 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los
divs que elimine ese mismo elemento del html. */

const divs = container.querySelectorAll('div');

divs.forEach(div => {
    let btnDelete = document.createElement('button');
    btnDelete.textContent = 'Eliminar Este Div'

    btnDelete.addEventListener('click', () => {
    div.remove();
}); 

    div.appendChild(btnDelete)
});

