// creamos la interfaz Matricula co los campos especificados
interface Matricula {
    nombre: string,
    apellidos: string,
    // modilos profesionales ha de ser un array de string
    modulosProfesionales: string[],
    // el expediente debe ser una interfaz aparte
    expediente: Expediente
}
//creamos la interza de expediente
interface Expediente {
    curso: string,
    notaMedia: number
}

// delclaramos la constante como un array de matriculas
const alumnos: Matricula[] = [
    {
        nombre: "Isidoro",
        apellidos: "Abad Abenza",
        modulosProfesionales: ["Desarrollo Interfaces", "Procesos y Servicios", "Inglés", "Programación Multimedia"],
        expediente: {
            curso: "2DAM",
            notaMedia: 8.1
        }
    },
    {
        nombre: "Firdaus",
        apellidos: "Abouhafsse",
        modulosProfesionales: ["Desarrollo Interfaces", "Procesos y Servicios", "Inglés", "Programación Multimedia"],
        expediente: {
            curso: "2DAM",
            notaMedia: 9.1
        }
    },
    {
        nombre: "Camilo",
        apellidos: "Recchia",
        modulosProfesionales: ["Desarrollo Interfaces", "Procesos y Servicios", "Inglés", "Programación Multimedia"],
        expediente: {
            curso: "2DAM",
            notaMedia: 7.1
        }
    }
]
// hacemos el console.log accediendo a las posiciones de los objetos y a sus atributos
console.log("Nombre: ", alumnos[1].nombre, alumnos[1].apellidos);
console.log("Primer módulo profesional del alumno: ", alumnos[1].modulosProfesionales[1])
console.log("Curso y nota media: ", alumnos[1].expediente.curso, " \nNota Media: " + alumnos[1].expediente.notaMedia);

export { } 