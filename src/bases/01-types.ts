// Definiendo varios tipos de variables
// export const name: string = 'Virginia';
export let name = 'Virginia';
// console.log(name);

export const age: number = 35;
export const isValid: boolean = true;

// Type safety
name = 'Melissa';
// name = 123;
// name = true;
// name = undefined;

// Template string
export const templateString = `Esto es un string
multilinea
que puede tener
" dobles
' simple
inyectar valores ${name}
expresiones ${1 + 1}
números: ${age}
booleanos: ${isValid}
`;

console.log(templateString);
