import type { Direccion } from './Persona';
import { Jugador } from './Jugador';
import { Arbitro } from './Arbitro';
import { type Equipo, type SetPartido, Partido } from './Partido';
import { Calendario } from './Calendario';

// 1. Direcciones de prueba
const dir1: Direccion = { calle: "Gran Via 12", CP: 28013, localidad: "Madrid", provincia: "Madrid" };
const dir2: Direccion = { calle: "Alcala 45", CP: 28014, localidad: "Madrid", provincia: "Madrid" };

// 2. Creación de 6 Jugadores (2 por equipo)
const j1 = new Jugador("Carlos", "Alba", "600111222", dir1, 1, "M");
const j2 = new Jugador("Ana", "Gomez", "600222333", dir1, 2, "F");

const j3 = new Jugador("Luis", "Lopez", "600333444", dir2, 3, "M");
const j4 = new Jugador("Marta", "Martin", "600444555", dir2, 1, "F");

const j5 = new Jugador("Pedro", "Carrasco", "600555666", dir1, 4, "M");
const j6 = new Jugador("Elena", "Beltran", "600666777", dir2, 2, "F");

// 3. Creación de 3 Equipos
const equipo1: Equipo = { nombreEquipo: "Alba-Gomez", jugador1: j1, jugador2: j2 };
const equipo2: Equipo = { nombreEquipo: "Lopez-Martin", jugador1: j3, jugador2: j4 };
const equipo3: Equipo = { nombreEquipo: "Carrasco-Beltran", jugador1: j5, jugador2: j6 };

// 4. Creación de 2 Árbitros
const arb1 = new Arbitro("Juan", "Perez", "611222333", dir1, 101, "M");
const arb2 = new Arbitro("Sofia", "Ruiz", "611444555", dir2, 102, "F");

// 5. Definición de Resultados de Sets (Estructura para nota)
const resPartido1: SetPartido[] = [
    { juegosEquipo1: 6, juegosEquipo2: 4 },
    { juegosEquipo1: 3, juegosEquipo2: 6 },
    { juegosEquipo1: 7, juegosEquipo2: 5 }
]; // Gana Equipo 1 (2-1)

const resPartido2: SetPartido[] = [
    { juegosEquipo1: 2, juegosEquipo2: 6 },
    { juegosEquipo1: 1, juegosEquipo2: 6 }
]; // Gana Equipo 2 (0-2)

const resPartido3: SetPartido[] = [
    { juegosEquipo1: 6, juegosEquipo2: 2 },
    { juegosEquipo1: 6, juegosEquipo2: 3 }
]; // Gana Equipo 1 (2-0)

// 6. Creación de 3 Partidos
const partido1 = new Partido(equipo2, equipo3, arb1, "2026-11-01", "10:00", "Polideportivo Centro", 1, resPartido1);
const partido2 = new Partido(equipo1, equipo3, arb2, "2026-11-01", "11:30", "Polideportivo Centro", 2, resPartido2);
const partido3 = new Partido(equipo1, equipo2, arb1, "2026-11-08", "10:00", "Club Padel Norte", 5, resPartido3);

// 7. Inicialización del Calendario y ejecución de la liga
const miCalendario = new Calendario([partido1, partido2, partido3]);

// Imprimimos el cuadrante completo por la terminal
miCalendario.mostrarCalendario();