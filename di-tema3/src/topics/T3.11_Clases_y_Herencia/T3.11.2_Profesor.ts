import { Persona } from './T3.11.1_Persona_herencia';

class Profesor extends Persona {
    private centro: string;
    private especialidad: string;
    private departamento: string;

    constructor(
        // Atributos heredados de Persona
        nombre: string,
        apellidos: string,
        edad: number,
        localidad: string,
        // Atributos específicos de Profesor
        centro: string,
        especialidad: string,
        departamento: string,
        // Atributo opcional heredado (viene de Persona)
        sexo?: string
    ) {
        // Usamos super() para inicializar los atributos de la clase padre Persona
        super(nombre, apellidos, edad, localidad, sexo);

        // Inicializamos los atributos específicos de Profesor
        this.centro = centro;
        this.especialidad = especialidad;
        this.departamento = departamento;
    }

    // Método específico para el profesor
    getProfesor(): string {
        // Usamos getPersona() que es el nombre correcto del método en la clase Persona
        return `${this.getPersona()} Profesor/a de ${this.especialidad} en el departamento de ${this.departamento} (${this.centro}).`;
    }
}

export { Profesor };