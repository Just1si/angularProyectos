
const nombre = "Goku";
let puntosVida: number | String = 100;
let puntosVida2: number = 100;
const estaVivo: boolean = true;

puntosVida = 'Llena';

// no puede hacerse puntosVida2 = 'Full' porque la variable la hemos declarado solamente como number

console.log(nombre);
console.log(puntosVida);
console.log(puntosVida2);

console.log({ nombre, puntosVida, puntosVida2, estaVivo })

export { };