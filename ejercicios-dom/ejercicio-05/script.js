/* Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html
que imprima cada uno de los albums. Que tenga la apariencia de una web completa dentro de lo posible. */

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const albumImages = {
    "De Mysteriis Dom Sathanas": "https://coverartarchive.org/release/143fb4d4-ee89-3af6-b411-dbb17177b5e8/2699606408.jpg",
  "Reign of Blood": "https://coverartarchive.org/release/f09a3d0b-5760-41e5-bd62-1e7403b27522/26676279934.jpg",
  "Ride the Lightning": "https://coverartarchive.org/release/589ff96d-0be8-3f82-bdd2-299592e51b40/41578959727.jpg",
  "Painkiller": "https://coverartarchive.org/release/f3228f88-1315-4f7e-9c68-2acf0d2f6e90/7356437148.jpg",
  "Iron Fist": "https://coverartarchive.org/release/f3c33969-9bb8-3533-af37-4440259a3512/34812099625.jpg"
}
const h1 = document.createElement("h1");
h1.textContent = "Mis Discos Fav's!"
document.body.appendChild(h1);
const div = document.createElement("div");


const ul = document.createElement("ul");

for (const album of albums) {
    li = document.createElement("li");
    li.textContent = album;
    const img = document.createElement("img");
    img.src = albumImages[album];
    img.alt = `{album} cover`;
    li.prepend(img);
    ul.appendChild(li);   
}
div.appendChild(ul); 
document.body.appendChild(div);