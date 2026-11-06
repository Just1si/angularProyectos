// creamos las interfaces prara definir la estructura de los objetos 

export interface Direccion {
    calle: string;
    cp: string;
    localidad: string;
    provincia: string;
}

export interface Ensenanza {
    nivel: string;
    esObligatoria: boolean;
    familiaProfesional?: string; // lo creamos opcional ya que se pide que se indique si es de FP o si no se deje en blanco  
    turno: 'Mañana' | 'Tarde' | 'Telemático'; // lo creamos como un tipo literal para que solo pueda tomar uno de los tres valores
}

export interface Alumno {
    nombre: string;
    edad: number;
    sexo: string;
    ensenanza: Ensenanza; // objeto tipo enseñanza anidado
    direccion: Direccion; // objeto tipo direccion anidado
}

export interface Instituto {
    nombre: string;
    director: string;
    telefono: string;
    correo: string;
    direccion: Direccion;
    alumnos: Alumno[]; // array de objetos tipo Alumno
}


// Desestructuramos alumnos y nombre del instituto mediante parámetros
// o trabajamos directamente sobre el objeto recibido
export function matricularAlumno(instituto: Instituto, alumno: Alumno): void {
    const { nombre: nombreInstituto, alumnos } = instituto;
    alumnos.push(alumno);
    console.log(`Alumno/a ${alumno.nombre} matriculado/a con éxito en el instituto ${nombreInstituto}.`);
}


// desestructuramos el listado de alumnos del instituto
export function mostrarAlumnos(instituto: Instituto): void {
    const { alumnos } = instituto;
    
    if (alumnos.length === 0) {
        console.log("No hay alumnos matriculados todavía.");
        return;
    }

    // Desestructuración anidada dentro del bucle forEach (nombre, nivel de enseñanza y localidad)
    alumnos.forEach(({ nombre, ensenanza: { nivel }, direccion: { localidad } }) => {
        console.log(`Alumno: ${nombre} | Nivel: ${nivel} | Localidad: ${localidad}`);
    });
}

// lo desestructuramos de forma anidada para extraer directamente los datos de la dirección 

export function mostrarDireccionInstituto(instituto: Instituto): void {
    const { direccion: { calle, cp, localidad, provincia } } = instituto;

    console.log("Dirección del instituto:" +`${calle}, CP: ${cp} - ${localidad} (${provincia})`);
}