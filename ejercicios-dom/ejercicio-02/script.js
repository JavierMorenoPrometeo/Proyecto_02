//2.1 Inserta dinamicamente en un html un div vacio con javascript.

let div = document.createElement("div");
document.body.appendChild(div);

//2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.

let div2 = document.createElement("div");
let p = document.createElement("p");
div2.appendChild(p);
document.body.appendChild(div2);

//2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.

let div3 = document.createElement("div");

for (let i = 0; i < 6; i++) {
    let p = document.createElement("p");
    div3.appendChild(p);
}

document.body.appendChild(div3);

//2.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.

let p2 = document.createElement("p");
let textP2 = document.createTextNode("Soy dinámico!");
p2.appendChild(textP2);
document.body.appendChild(p2);

//2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.

let textH2 = document.createTextNode('Wubba Lubba dub dub');
let h2 = document.querySelector('.fn-insert-here')
h2.appendChild(textH2);


//2.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

ul = document.createElement('ul')
for (const app of apps) {
    let li = document.createElement('li');
    let text = document.createTextNode(app);
    li.appendChild(text);
    ul.appendChild(li);
}
document.body.appendChild(ul);

//2.7 Elimina todos los nodos que tengan la clase .fn-remove-me

let elementToDestroy = document.querySelectorAll('.fn-remove-me');
for (let element of elementToDestroy) {
    element.remove();
}

//2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. Recuerda que no solo puedes insertar elementos con .appendChild.

let p3 = document.createElement('p');
let textP3 = document.createTextNode('Voy en medio');
p3.appendChild(textP3)
let secondDiv = document.querySelectorAll('div')[1];
secondDiv.before(p3);

//2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here

let divs = document.querySelectorAll('div.fn-insert-here');
for (const div of divs) {
    let p = document.createElement('p');
    p.textContent = 'Voy dentro!';
    div.appendChild(p);
}