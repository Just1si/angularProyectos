// aunque estamos trabajando con clases y herencias, dado que 
// la dirección no va a tener métodos sino que va a ser un simple contenedor de información
// la declaramos como interfaz 
export interface Direccion {
    calle: string;
    CP: number;
    localidad: string;
    provincia: string;
}

//declaramos la clase persona
class Persona {

    // en las versiones más recientes de TypeScript aparece el error
    // ts(1294): This syntax is not allowed when 'erasableSyntaxOnly'
    // Esto pasa porque está activada la regla erasableSyntaxOnly: true 
    // en la configuración de VSC. Esta regla prohíbe tres cosas específicas:
    // 1. Los enum tradicionales.
    // 2. Los namespace.
    // 3. El truco de crear propiedades directamente en los parámetros del constructor (como constructor(private calle: string))

    //por esta razón aunque añadamos código boilerPlate vamos a añadir los atributos y a instanciar los constructores de una forma 
    // acorde con el paradigma de la POO ya que ese es el objetivo primordial de TypeScript en relación a 
    // JavaScript (que no de dolor de cabeza depurarlo porque JS se lo traga todo)

    protected nombre: string;
    protected apellidos: string;
    protected telefono: string;
    protected genero?: string;
    protected direccion?: Direccion; // TypeScript valida que el objeto tenga la estructura de arriba

    constructor(
        nombre: string,
        apellidos: string,
        telefono: string,
        direccion?: Direccion,
        genero?: string
    ) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.telefono = telefono;
        this.direccion = direccion;
        this.genero = genero;
    }

    public getNombre(): string {
        return `${this.nombre} ${this.apellidos}`;
    }

    public getDireccion(): Direccion | undefined {
        return this.direccion;
    }

}
export { Persona };
