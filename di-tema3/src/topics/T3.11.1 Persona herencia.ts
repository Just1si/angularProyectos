class Persona {

    // declaramos los atributos y usamos protected como modificador para que las clases que hereden de esta puedan usar estos atributos
    protected nombre: string;
    protected apellidos: string;
    protected edad: number;
    protected localidad: string;
    protected sexo?: string; // Atributo opcional

    constructor(
        nombre: string,
        apellidos: string,
        edad: number,
        localidad: string,
        sexo?: string
    ) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.localidad = localidad;
        this.sexo = sexo;
    }

    // creamos un método para obtener la información de sus campos
    getPersona(): string {
        const sexoInfo = this.sexo ? `, Sexo: ${this.sexo}` : '';
        return `${this.nombre} ${this.apellidos}, ${this.edad} años, residente en ${this.localidad}${sexoInfo}.`;
    }
}

// debemos incluir la clase dentro del export ya que si no no pueden heredar 
export { Persona }