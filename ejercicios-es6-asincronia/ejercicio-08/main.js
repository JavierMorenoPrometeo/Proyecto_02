const got = async () => {
    const res = await fetch ('https://thronesapi.com/api/v2/Characters');
    const data = await res.json();
    rendergot(data)
};

const rendergot = (data) => {
    const character = document.querySelector('#character-list');
    const img = document.querySelector('.character-image');
    character.innerHTML = `<option value="">--Selecciona un personaje--</option>` + data.map(character => `
    <option value ="${character.imageUrl}">${character.fullName}</option>`).join("");
    character.addEventListener('change' ,() => {
        img.src = character.value;

    })        
}

document.addEventListener("DOMContentLoaded", () => {
    got ()
})