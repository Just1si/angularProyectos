// en javascript funcionaría recibir cualquier tipo de variable y operar con ella, pero en typeScript no,
//en este caso personaje no sabemos qué es y por lo tanto para ts debemos definirlo

/*
function curarPersonaje(personaje, cantidad) => {

    personaje.pv += cantidad;

    }
*/

interface Personaje {
    nombre: string;
    pv: number;
    muestraPV: () => void;
}

const curarPersonaje = (personaje: Personaje, cantidad: number) => {
    personaje.pv += cantidad;
}

const saiyan: Personaje = {
    nombre: 'Truks',
    pv: 100,
    muestraPV() {
        //accedemos a los atributos de un objeto como en python
        console.log(`Puntos de vida de ${saiyan.nombre}: ${this.pv}`)
    }
}

saiyan.muestraPV();
console.log(`Curando a ${saiyan.nombre}`);
curarPersonaje(saiyan, 105);
saiyan.muestraPV();

export { }