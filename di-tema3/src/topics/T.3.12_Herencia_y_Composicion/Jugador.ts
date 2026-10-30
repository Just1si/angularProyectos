// Importamos tanto Persona como Direccion desde el archivo base
import { Persona } from "./Persona";
import type { Direccion } from "./Persona";
const Categoria = {
    Uno: 1,
    Dos: 2,
    Tres: 3,
    Cuatro: 4,
    Cinco: 5,
    Seis: 6
} as const;

type CategoriaType = typeof Categoria[keyof typeof Categoria];

class Jugador extends Persona {

    private categoria: CategoriaType;

    constructor(
        nombre: string,
        apellidos: string,
        telefono: string,
        direccion: Direccion,
        categoria: CategoriaType,
        genero: string
    ) {
        super(nombre, apellidos, telefono, direccion, genero);
        this.categoria = categoria;
    }
}

export { Jugador };
