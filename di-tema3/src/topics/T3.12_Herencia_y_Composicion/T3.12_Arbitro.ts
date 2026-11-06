import { Persona } from "./T3.12_Persona";
// como comentabamos en la clase persona, al tener la última versión de TS y de VSC hay algunas caracteristicas que resultan 
// extrañas, o diferentes de los apuntes, como es la obligatoriedad de importar las interfaces (o al menos a mi en este caso es lo que me ha sucedido)
// como import type en vez de usar directamente el import

import type { Direccion } from "./T3.12_Persona";

class Arbitro extends Persona {

    // atributo nuevo especifico
    private numeroColegiado: number;

    // para cada nuevo constructor volvemos a escribir los atributos 
    constructor(
        nombre: string,
        apellidos: string,
        telefono: string,

        //añadimos el nuevo parámetro antes que el atributo opcional
        numeroColegiado: number,
        direccion?: Direccion,
        genero?: string
    ) {
        // llamamos al super constructor y le pasamos los parametros
        super(nombre, apellidos, telefono, direccion, genero);
        // asignamos valor al nuevo atributo
        this.numeroColegiado = numeroColegiado;
    }


    // necesitamos crear un metodo (o creo que es mejor crear un método que usar la desestructuración) para obtener 
    // los atributos del arbitro para mostrarlos en Partido para ello 
    public getNombreCompleto(): string {
        return `${this.nombre} ${this.apellidos} (Nº ${this.numeroColegiado})`;
    }

}
export { Arbitro }