const poke = async () => {
    const random = Math.floor(Math.random() * 151) + 1;
    const res = await fetch (`https://pokeapi.co/api/v2/pokemon/${random}`);
    const data = await res.json();
    pokemon(data)
};

const pokemon = (data) => {
    const img = document.querySelector('.random-image');
    img.src = data.sprites.other['official-artwork'].front_default;
    img.alt = data.name
}

document.addEventListener("DOMContentLoaded", () => {
    poke ()
})