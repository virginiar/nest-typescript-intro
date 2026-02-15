import './style.css';

// import { name, age } from './bases/01-types.ts';
import { bulbasaur, pokemonIds, pokemons } from './bases/02-objects';

/* document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>¡Hola ${name}!</h1>
    <p> Tienes ${age} años.</p>
  </div>
`; */ 

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>¡Hola Vite!</h1>
    <p>${pokemonIds.join(', ')}</p>
    <p>${bulbasaur.name}</p>
    <p>${pokemons.join(', ')}</p>
  </div>
`;

