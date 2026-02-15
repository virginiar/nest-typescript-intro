import './style.css';

import { name, age } from './bases/01-types.ts';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>¡Hola ${name}!</h1>
    <p> Tienes ${age} años.</p>
  </div>
`; 


