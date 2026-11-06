interface Pasajero {
    nombre: string;
    hijos?: string[];
}

const pasajero1: Pasajero = {
    nombre: 'Isidoro',
}

const pasajero2: Pasajero = {
    nombre: 'Lola',
    hijos: ['Maria', 'JoseFina', 'Emilio', 'Isidoro', 'Dolores']
}

const imprimirHijos = (pasajero: Pasajero) => {

    const cuantosHijos = pasajero.hijos?.length || 0;
    return cuantosHijos;

}

const numeroHijos = (pasajero: Pasajero) => {
    const cuantosHijos = pasajero.hijos!.length || 0;
    return cuantosHijos;
}

imprimirHijos(pasajero1);
imprimirHijos(pasajero2);

console.log(numeroHijos(pasajero1));
console.log(numeroHijos(pasajero2))
