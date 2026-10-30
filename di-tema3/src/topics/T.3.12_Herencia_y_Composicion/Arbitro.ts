import { Persona } from "./Persona";
import type { Direccion } from "./Persona";
class Arbitro extends Persona {

    private numeroColegiado: number;

    constructor(
        nombre: string,
        apellidos: string,
        telefono: string,
        direccion: Direccion,
        numeroColegiado: number,
        genero: string
    ) {
        super(nombre, apellidos, telefono, direccion, genero);
        this.numeroColegiado = numeroColegiado;
    }


    // 1. Añadimos de nuevo el método que necesita el Partido
    public getNombreCompleto(): string {
        return `${this.nombre} ${this.apellidos} (Nº ${this.numeroColegiado})`;
    }

}
export { Arbitro }