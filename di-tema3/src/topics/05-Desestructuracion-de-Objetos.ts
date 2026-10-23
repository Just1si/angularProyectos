interface ReproductorAudio {

    volumenAudio: number,
    duracionCancion: number,
    cancion: string,
    detalles: detalles

}

interface detalles {
    autor: string,
    anio: number
}

const reproductorAudio: ReproductorAudio = {

    volumenAudio: 100,
    duracionCancion: 120,
    cancion: "Song Two",
    detalles: {
        autor: "Oasis",
        anio: 2000
    }
}

// podemos acceder a los atributos de un objeto creando una variable
// con uno solo de los parámetros
const { cancion } = reproductorAudio;
console.log(cancion);

const autor = reproductorAudio.detalles.autor;
console.log(autor);

// podemos así mismo acceder a un valor en un array 

const dbz: string[] = ["Goku", "Chichi", "Goten"];
console.log("Personaje 2: ", dbz[1])
// o almacenandolo en una constante
const pj = dbz[0];
console.log("Personaje 1: ", pj);


export { }