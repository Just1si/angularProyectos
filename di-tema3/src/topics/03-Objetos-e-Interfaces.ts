// práctica 03-Objetos-e-Interfaces.ts

// creamos la interfaz alumno con los campos requeridos
interface Alumno {
    nombre: string;
    apellidos: string;
    nacionalidad: string;
    año_nacimiento: number;
    telefono: string;
    correo_electronico: string;
    modulos_profesionales_matriculados: string[];
    convalida_IPE: boolean;
    nivel_padel?: string;
    centro_procedencia?: string;
}

// declaramos const alumno1 de tipo Alumno y le asignamos valores a sus campos
const alumno1: Alumno = {
    nombre: 'Juan',
    apellidos: 'Pérez',
    nacionalidad: 'Española',
    año_nacimiento: 2000,
    telefono: '123456789',
    correo_electronico: 'asgfg@ejemplo.com',
    modulos_profesionales_matriculados: ['IPE', 'Acceso a datos', 'Desarrollo de interfaces'],
    convalida_IPE: true,
    nivel_padel: 'Intermedio', // campo opcional que rellenamos para mostrarlo
    centro_procedencia: 'IES Playamar'
};

const alumno2: Alumno = {
    nombre: 'María',
    apellidos: 'García',
    nacionalidad: 'Española',
    año_nacimiento: 2001,
    telefono: '987654321',
    correo_electronico: 'maria.garcia@ejemplo.com',
    modulos_profesionales_matriculados: ['IPE', 'Acceso a datos', 'Desarrollo de interfaces'],
    convalida_IPE: false
}; // en este objeto no rellenamos los campos opcionales ni los incluimos en la creación para mostrar que cuando se declaran como "?", es decir, opcionales, no es obligatorio rellenarlos ni incluiorlos 

// Mostramos en consola como hasta ahora (por si acaso)
console.table(alumno1);
console.table(alumno2);




// ¡NUEVO! Pintarlo también en el HTML de la página web:
const contenedor = document.querySelector<HTMLDivElement>('#app');

if (contenedor) {
    const resultadoDiv = document.createElement('div');
    resultadoDiv.innerHTML = `
        <h3>Datos del Alumno:</h3>
        <ul>
            <li><strong>Nombre:</strong> ${alumno1.nombre}</li>
            <li><strong>Apellidos:</strong> ${alumno1.apellidos}</li>
            <li><strong>Nacionalidad:</strong> ${alumno1.nacionalidad}</li>
            <li><strong>Año de Nacimiento:</strong> ${alumno1.año_nacimiento}</li>
            <li><strong>Teléfono:</strong> ${alumno1.telefono}</li>
            <li><strong>Correo Electrónico:</strong> ${alumno1.correo_electronico}</li>
            <li><strong>Módulos Profesionales Matriculados:</strong> ${alumno1.modulos_profesionales_matriculados.join(', ')}</li>
            <li><strong>Convalida IPE:</strong> ${alumno1.convalida_IPE ? 'Sí' : 'No'}</li>
            <li><strong>Nivel de Padel:</strong> ${alumno1.nivel_padel || 'No especificado'}</li>
            <li><strong>Centro de Procedencia:</strong> ${alumno1.centro_procedencia || 'No especificado'}</li>
        </ul>
    `;
    contenedor.appendChild(resultadoDiv);
}
   
const divResultado = document.querySelector<HTMLDivElement>('#resultado');

if (divResultado) {
    divResultado.innerHTML = `
        <table border="1" style="border-collapse: collapse; width: 100%; font-family: sans-serif; margin-top: 10px;">
            <tr style="background-color: #f2f2f2;">
                <th style="padding: 8px; text-align: left;">Campo</th>
                <th style="padding: 8px; text-align: left;">Valor</th>
            </tr>
            <tr>
                <td style="padding: 8px;"><strong>Nombre</strong></td>
                <td style="padding: 8px;">${alumno1.nombre} ${alumno1.apellidos}</td>
            </tr>
            <tr>
                <td style="padding: 8px;"><strong>Nacionalidad</strong></td>
                <td style="padding: 8px;">${alumno1.nacionalidad}</td>
            </tr>
            <tr>
                <td style="padding: 8px;"><strong>Año de Nacimiento</strong></td>
                <td style="padding: 8px;">${alumno1.año_nacimiento}</td>
            </tr>
            <tr>
                <td style="padding: 8px;"><strong>Módulos</strong></td>
                <td style="padding: 8px;">${alumno1.modulos_profesionales_matriculados.join(', ')}</td>
            </tr>
            <tr>
                <td style="padding: 8px;"><strong>Nivel de Pádel</strong></td>
                <td style="padding: 8px;">${alumno1.nivel_padel ?? 'No especificado'}</td>
            </tr>
        </table>
    `;
}

export {};