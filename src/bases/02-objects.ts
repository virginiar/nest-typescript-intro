export const pokemonIds = [1, 20, 30, 34, 66];
// pokemonIds.push('Melissa');
// pokemonIds.push(7);
// pokemonIds.push(+'10');
// pokemonIds.push(Number('20'));
// console.log(pokemonIds);

interface Pokemon {
    id: number;
    name: string;
    age?: number;
    // age: number | undefined;
}

export const bulbasaur: Pokemon = {
    id: 1,
    name: 'Bulbasaur',
    // age: 'xxiii'
    age: 2
};

console.log(bulbasaur);

export const charmander: Pokemon = {
    id: 4,
    name: 'Charmander',
    age: 1
};

export const pokemons: Pokemon[] = [];

pokemons.push(charmander, bulbasaur);
console.log(pokemons);