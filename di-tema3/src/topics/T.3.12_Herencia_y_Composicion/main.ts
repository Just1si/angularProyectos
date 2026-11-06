import type { Direccion } from './Persona';
import { Jugador } from './Jugador';
import { Arbitro } from './Arbitro';
import { type Equipo, type SetPartido, Partido } from './Partido';
import { Calendario } from './Calendario';
import { getElementosArray } from './Servicios'
// creamos las direcciones
const dir1: Direccion = { calle: "Calle Larios", CP: 29001, localidad: "Málaga", provincia: "Málaga" };
const dir2: Direccion = { calle: "Calle Benyamina 13", CP: 29620, localidad: "Torremolinos", provincia: "Málaga" };

// creamos jugadores
const j1 = new Jugador("Isidoro", "Abad", "600111222", dir1, 1, "M");
const j2 = new Jugador("Ana", "Gomez", "600222333", dir1, 2, "F");

const j3 = new Jugador("Firdaus", "Bourfass", "600333444", dir2, 3, "F");
const j4 = new Jugador("Camilo", "Recchia", "600444555", dir2, 1, "M");

const j5 = new Jugador("Alexis", "Balboteo", "600555666", dir1, 4, "M");
const j6 = new Jugador("Elena", "Beltran", "600666777", dir2, 2, "F");

// creamos los equipos
const equipo1: Equipo = { nombreEquipo: "Abad-Gomez", jugador1: j1, jugador2: j2 };
const equipo2: Equipo = { nombreEquipo: "Bourfass-REcchia", jugador1: j3, jugador2: j4 };
const equipo3: Equipo = { nombreEquipo: "Balboteo-Beltran", jugador1: j5, jugador2: j6 };

// creamos los arbitros
const arb1 = new Arbitro("Antonio", "Lopez", "611222333", dir1, 101, "M");
const arb2 = new Arbitro("Carmen", "Abad", "611444555", dir2, 102, "F");

// hardcodeamos los resultados de los partidos
const resPartido1: SetPartido[] = [
    { juegosEquipo1: 6, juegosEquipo2: 4 },
    { juegosEquipo1: 3, juegosEquipo2: 6 },
    { juegosEquipo1: 7, juegosEquipo2: 5 }
];

const resPartido2: SetPartido[] = [
    { juegosEquipo1: 2, juegosEquipo2: 6 },
    { juegosEquipo1: 1, juegosEquipo2: 6 }
];

const resPartido3: SetPartido[] = [
    { juegosEquipo1: 6, juegosEquipo2: 2 },
    { juegosEquipo1: 6, juegosEquipo2: 3 }
];

// ahora creamos los partidos con los equipos, los árbitros y los resultados
const partido1 = new Partido(equipo2, equipo3, arb1, "2026-11-01", "10:00", "Polideportivo Municipal Málaga", 1, resPartido1);
const partido2 = new Partido(equipo1, equipo3, arb2, "2026-11-01", "11:30", "Polideportivo Municipal Málaga", 2, resPartido2);
const partido3 = new Partido(equipo1, equipo2, arb1, "2026-11-08", "10:00", "Club Padel Torremolinos", 5, resPartido3);

// agregamos al calendario los partidos jugados
const miCalendario = new Calendario();
miCalendario.agregarPartido(partido1);
miCalendario.agregarPartido(partido2);
miCalendario.agregarPartido(partido3);

// creamos un array de Jugador para almacenar ahí todos los jugadores creados
// pudiéramos haberlo creado directamente como un array 
// pero en las especificaciones del ejercicio ponía "reutilizar el código del ejercicio anterior"
const jugadores: Jugador[] = [j1, j2, j3, j4, j5, j6];

// lo mismo para los partidos
const partidos: Partido[] = [partido1, partido2, partido3];

// mostramos los jugadores
getElementosArray<Jugador>("Jugadores", jugadores);
// mostramos partidos
getElementosArray<Partido>("Partidos: ", partidos)