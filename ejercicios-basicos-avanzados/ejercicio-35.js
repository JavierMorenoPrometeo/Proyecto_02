/* Ejercicio 35

Desarrolla una función que busque en un array de objetos representando mutantes si existe alguno con un poder específico y retorne un mensaje indicando si fue encontrado o no.
Considera el caso de múltiples mutantes con el mismo poder. */

const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    let count = 0
    for (const mutant of mutants) {
        if (mutant.power === power) {
            count += 1;
        }
    }
    if (count === 0) {
        return 'No se encontró ningún mutante con ese poder.';
    }
    if  (count === 1) {
        return 'Se encontró 1 mutante con ese poder';
    } else {
        return `Se encontraron ${count} mutantes con ese poder`
    }
}
console.log(findMutantByPower(mutants, 'regeneration'));
