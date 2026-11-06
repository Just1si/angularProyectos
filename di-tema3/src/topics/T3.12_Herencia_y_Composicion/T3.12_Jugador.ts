// Importamos tanto Persona como Direccion desde el archivo base
import { Persona } from "./T3.12_Persona";
import type { Direccion } from "./T3.12_Persona";

// se nos pide que los jugadores tengan categoria y en java hubiera usado un enum para hacerlo
// pero parece que el uso "tradicional" de enum está obsoleto y VSC no lo permite,
// después de consultar la documentación se crea la categoría como una constante y luego como un
// siendo esta la única solución que he encontrado a que solo se permita categorias del 1 al 6
const Categoria = {
    Uno: 1,
    Dos: 2,
    Tres: 3,
    Cuatro: 4,
    Cinco: 5,
    Seis: 6
} as const;

// tipo de unión acotado (eso creo) para que lo valores de esta variable solo tomen los que permitimos
type CategoriaType = typeof Categoria[keyof typeof Categoria];

class Jugador extends Persona {
    // atributo específico
    private categoria: CategoriaType;
    // lo mismo que hemos hecho para árbitro
    constructor(
        nombre: string,
        apellidos: string,
        telefono: string,
        categoria: CategoriaType,
        direccion?: Direccion,
        genero?: string
    ) {
        super(nombre, apellidos, telefono, direccion, genero);
        this.categoria = categoria;
    }
}

export { Jugador };
