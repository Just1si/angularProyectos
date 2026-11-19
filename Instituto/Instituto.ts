interface Direccion {
    calle: string,
    localidad: string,
    cp: string
}
interface Enseñanza {
    nivel: 'Primaria' | 'Secundaria' | 'FP',
    FamiliaProfesional?: string,
    esObligatoria?: boolean,
    horario: 'Mañana' | 'Tarde' | 'Telemático'

}

class Persona {

    constructor(
        public nombre: string,
        public telefono: string,
        public correo: string,
        public direccion: Direccion
    ) {

    }

}

class Alumno extends Persona {

    constructor(
        nombre: string,
        telefono: string,
        correo: string,
        direccion: Direccion,

        public edad: number,
        public enseñanza: Enseñanza,
        public sexo?: string
    ) {
        super(nombre, telefono, correo, direccion)

    }

    public getAlumno(): string {
        return `${this.nombre}, ${this.edad} años, Sexo: ${this.sexo ?? 'No especificado'}, Tel: ${this.telefono}, Correo: ${this.correo}, ${this.getDireccion()}, ${this.getEnsennanza()}`
    }

    public getDireccion(): string | undefined {

        return `Calle: ${this.direccion.calle}, Localidad: ${this.direccion.localidad}, CP: ${this.direccion.cp}`
    }

    public getEnsennanza(): string {
        return `Nivel: ${this.enseñanza.nivel}, Horario: ${this.enseñanza.horario}`
    }
}

const dir1: Direccion(calle: 'Falsa', localidad: 'Malaga', cp: '29004');
const alumno1 = new Alumno();