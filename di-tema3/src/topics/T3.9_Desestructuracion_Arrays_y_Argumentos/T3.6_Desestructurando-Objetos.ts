// creamos la interfaz para el alumno
interface AlumnoFP {
    nombre: string,
    apellidos: string,
    annoNacimiento: number,
    nacionalidad: string,
    matricula: Matricula
}
// creamos la interfaz para las matriculas
interface Matricula {
    //debemos declarar los modulos como un array de string
    moduloProfesional: string[],
    cicloFormativo: string,
    centroEducativo: CentroEducativo
}
// creamos la interfaz para el centro
interface CentroEducativo {
    centro: string,
    localidad: string,
    codigoCentro: number,
    telefono: string
}
// creamos el primer alumno
const alumn1: AlumnoFP = {
    nombre: "Isidoro",
    apellidos: "Abad Abenza",
    annoNacimiento: 1992,
    nacionalidad: "española",
    matricula: {
        moduloProfesional: ["Interfaces de Usuario", "Acceso a Datos", "Programación Multimedia"],
        cicloFormativo: "DAM",
        centroEducativo: {
            centro: "IES Playamar",
            localidad: "Torremolinos",
            codigoCentro: 123456789,
            telefono: "900 000 000"
        }
    }
}
// creamos el segundo alumno
const alumn2: AlumnoFP = {
    nombre: "Camilo",
    apellidos: "Recchia",
    annoNacimiento: 2005,
    nacionalidad: "argentina",
    matricula: {
        moduloProfesional: ["Sistemas y procesos", "Interfaces de Usuario", "Acceso a Datos", "Programación Multimedia"],
        cicloFormativo: "DAM",
        centroEducativo: {
            centro: "IES Playamar",
            localidad: "Torremolinos",
            codigoCentro: 123456789,
            telefono: "900 000 001"
        }
    }
}
// mostramos ambos alumnos en formato tabla
console.log('Inicio');

console.log(JSON.stringify(alumn1, null, 2));
// discutido con el profesor adujo que no había que darle demasiadas vueltas
// a que en la salida en consola no apareciesen todos los campos del objeto

console.table(alumn1);
console.table(alumn1.matricula);
console.table(alumn1.matricula.centroEducativo)

// Para uno de ellos mostrar, utilizando la desestructuración:
// Alumno: Nombre + Apellidos
// Ciclo Formativo: Ciclo Formativo
// Centro: Centro

// 1. Desestructuración de alumn2 (Nombre y Apellidos)
const { nombre, apellidos } = alumn2;
console.log(`Alumno: - "${nombre} ${apellidos}"`);

// 2 y 3. Desestructuración anidada de alumn2 (Ciclo Formativo y Centro)
// Extraemos 'cicloFormativo' y bajamos un nivel más para extraer 'centro'
const { cicloFormativo, centroEducativo: { centro } } = alumn2.matricula;

console.log("Ciclo Formativo:", cicloFormativo);
console.log("Centro:", centro);
export { }

