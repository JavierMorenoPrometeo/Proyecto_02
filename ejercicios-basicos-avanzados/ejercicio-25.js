/* Ejercicio 25

Dada una lista de películas, cuenta cuántas son de antes del año 2000 y cuántas son posteriores, utilizando un bucle.
Imprime ambos conteos por consola. */

const movies = [
  { title: 'The Matrix', releaseYear: 1999 },
  { title: 'Star Wars: Episode IV _ A New Hope', releaseYear: 1977 },
  { title: 'Inception', releaseYear: 2010 },
  { title: 'Jurassic Park', releaseYear: 1993 },
  { title: 'The Shawshank Redemption', releaseYear: 1994 },
  { title: 'Pulp Fiction', releaseYear: 1994 },
  { title: 'Avatar', releaseYear: 2009 },
  { title: 'The Dark Knight', releaseYear: 2008 },
  { title: 'Fight Club', releaseYear: 1999 },
  { title: 'Forrest Gump', releaseYear: 1994 }
];

const movies2000 = []
const moviespost = []

for (let i = 0; i < movies.length; i++) {
  const element = movies[i];
  if (element.releaseYear < 2000) {
    movies2000.push(element);  
  }
  else{
    moviespost.push(element);
  }
}
console.log('Películas de antes del 2000:' , movies2000.length);
console.log('Películas posteriores al 2000:' , moviespost.length);

