import './style.css';

// import { name, age } from './bases/01-types.ts';
// import { bulbasaur, pokemonIds, pokemons } from './bases/02-objects';
// import { charmander } from './bases/03-classes';
import { charmander } from './bases/04-injection';

// 01-types.ts
/* document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>¡Hola ${name}!</h1>
    <p> Tienes ${age} años.</p>
  </div>
`; */

// 02-types.ts
/* document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>¡Hola Vite!</h1>
    <p>${pokemonIds.join(', ')}</p>
    <p>${bulbasaur.name}</p>
    <p>${pokemons.join(', ')}</p>
  </div>
`; */

// 03-classes.ts
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>¡Hola Vite!</h1>
    <p>${charmander.id} - ${charmander.name}</p>
  </div>
`;

