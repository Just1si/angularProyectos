import { 
    matricularAlumno, 
    mostrarAlumnos, 
    mostrarDireccionInstituto 
} from './T3.9.1 t9modulo-instituto';

import type { 
    Instituto, 
    Alumno, 
    Ensenanza, 
    Direccion 
} from './T3.9.1 t9modulo-instituto';
// creamos 3 enseñanzas
const ensenanza1: Ensenanza = {
    nivel: '1º ESO',
    esObligatoria: true,
    turno: 'Mañana'
};

const ensenanza2: Ensenanza = {
    nivel: '2º Bachillerato',
    esObligatoria: false,
    turno: 'Mañana'
};

const ensenanza3: Ensenanza = {
    nivel: 'Grado Superior de Desarrollo de Aplicaciones Multiplataforma (DAM)',
    esObligatoria: false,
    familiaProfesional: 'Informática y Comunicaciones',
    turno: 'Tarde'
};

// creamos direcciones e instituto
const direccionInstituto: Direccion = {
    calle: 'Ronda Alta de Benjamina, 12 ',
    cp: '29620',
    localidad: 'Torremolinos',
    provincia: 'Málaga'
};

const instituto: Instituto = {
    nombre: 'IES Playamar',
    director: 'Pepito Perez',
    telefono: '900 000 000',
    correo: 'mailsuperverdadero@iesplayamar.es',
    direccion: direccionInstituto,
    alumnos: [] // lo inicializamos vacio
};

// creamos 2 Alumnos 
const direccionAlumno1: Direccion = {
    calle: 'Calle falsa, 12, 1ºB',
    cp: '29001',
    localidad: 'Málaga',
    provincia: 'Málaga'
};

const alumno1: Alumno = {
    nombre: 'Juan Páramo',
    edad: 20,
    sexo: 'Masculino',
    ensenanza: ensenanza3,
    direccion: direccionAlumno1
};

const direccionAlumno2: Direccion = {
    calle: 'Calle Victoria, 8',
    cp: '29012',
    localidad: 'Málaga',
    provincia: 'Málaga'
};

const alumno2: Alumno = {
    nombre: 'Marie Curie',
    edad: 13,
    sexo: 'Femenino',
    ensenanza: ensenanza1,
    direccion: direccionAlumno2
};

// mostramos la dirección del instituto
mostrarDireccionInstituto(instituto);

// matriculamos a los dos alumnos en el instituto
matricularAlumno(instituto, alumno1);
matricularAlumno(instituto, alumno2);

// mostramos el listado completo de alumnos matriculados
mostrarAlumnos(instituto);

export {};