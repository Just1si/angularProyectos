import { Persona } from './T3.11.1 Persona herencia';

class Alumno extends Persona {
    // Declaración explícita de los atributos específicos de Alumno
    private centro: string;
    private curso: string;
    private asignaturas: string[]; // Listado de asignaturas (array de strings)

    constructor(
        // Parámetros heredados de Persona
        nombre: string,
        apellidos: string,
        edad: number,
        localidad: string,
        // Parámetros específicos de Alumno
        centro: string,
        curso: string,
        asignaturas: string[],
        sexo?: string // Parámetro opcional heredado
    ) {
        // Inicializamos la clase padre con super()
        super(nombre, apellidos, edad, localidad, sexo);

        // Asignamos los valores específicos
        this.centro = centro;
        this.curso = curso;
        this.asignaturas = asignaturas;
    }

    // Método específico para obtener la información completa del alumno
    getAlumno(): string {
        const listaAsignaturas = this.asignaturas.join(', ');
        return `${this.getPersona()} - Alumno de ${this.curso} en el centro ${this.centro}. Asignaturas: [${listaAsignaturas}].`;
    }
}

export { Alumno };