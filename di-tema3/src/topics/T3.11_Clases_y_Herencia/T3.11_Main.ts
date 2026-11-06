import { Profesor } from './T3.11.2_Profesor';
import { Alumno } from './T3.11.2_Alumno';

// 1. Crear una instancia de Profesor
const profesor1 = new Profesor(
    "isidoro",
    "abad",
    45,
    "malaga",
    "IES Playamar",
    "Física y Química",
    "Ciencias",
    "masculino"
);

// 2. Crear una instancia de Alumno
const alumno1 = new Alumno(
    "Lucía",
    "Pérez Gómez",
    16,
    "Málaga",
    "I.E.S. Campanillas",
    "4º de la E.S.O.",
    ["Matemáticas", "Física y Química", "Inglés", "Historia", "Informática"],
    "Femenino"
);

// 3. Mostrar sus datos utilizando sus respectivos métodos
console.log("--- DATOS DEL PROFESOR ---");
console.log(profesor1.getProfesor());

console.log("\n--- DATOS DEL ALUMNO ---");
console.log(alumno1.getAlumno());