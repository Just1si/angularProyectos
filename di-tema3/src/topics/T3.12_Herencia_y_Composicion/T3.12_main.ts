import type { Direccion } from './T3.12_Persona';
import { Jugador } from './T3.12_Jugador';
import { Arbitro } from './T3.12_Arbitro';
import { type Equipo, type SetPartido, Partido } from './T3.12_Partido';
import { Calendario } from './T3.12_Calendario';
import { getElementosArray } from './T3.12_Servicios';

// 1. Creamos las direcciones
const dir1: Direccion = { calle: "Calle Larios", CP: 29001, localidad: "Málaga", provincia: "Málaga" };
const dir2: Direccion = { calle: "Calle Benyamina 13", CP: 29620, localidad: "Torremolinos", provincia: "Málaga" };

// 2. Creamos jugadores (Ajustado: la dirección ahora va después de la categoría por ser opcional)
// Firma: constructor(nombre, apellidos, telefono, categoria, direccion?, genero?)
const j1 = new Jugador("Isidoro", "Abad", "600111222", 1, dir1, "M");
const j2 = new Jugador("Ana", "Gomez", "600222333", 2, dir1, "F");

const j3 = new Jugador("Firdaus", "Bourfass", "600333444", 3, dir2, "F");
const j4 = new Jugador("Camilo", "Recchia", "600444555", 1, dir2, "M");

const j5 = new Jugador("Alexis", "Balboteo", "600555666", 4, dir1, "M");
const j6 = new Jugador("Elena", "Beltran", "600666777", 2, dir2, "F");

// 3. Creamos los equipos
const equipo1: Equipo = { nombreEquipo: "Abad-Gomez", jugador1: j1, jugador2: j2 };
const equipo2: Equipo = { nombreEquipo: "Bourfass-Recchia", jugador1: j3, jugador2: j4 };
const equipo3: Equipo = { nombreEquipo: "Balboteo-Beltran", jugador1: j5, jugador2: j6 };

// 4. Creamos los árbitros
const arb1 = new Arbitro("Antonio", "Lopez", "611222333", dir1, 101, "M");
const arb2 = new Arbitro("Carmen", "Abad", "611444555", dir2, 102, "F");

// 5. Hardcodeamos los resultados de los partidos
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

// 6. Creamos los partidos respetando el orden del nuevo constructor
// Firma: constructor(equipo1, arbitro, fecha, hora, recinto, pista, resultado, equipo2?)
const partido1 = new Partido(equipo2, arb1, "2026-11-01", "10:00", "Polideportivo Municipal Málaga", 1, resPartido1, equipo3);
const partido2 = new Partido(equipo1, arb2, "2026-11-01", "11:30", "Polideportivo Municipal Málaga", 2, resPartido2, equipo3);
const partido3 = new Partido(equipo1, arb1, "2026-11-08", "10:00", "Club Padel Torremolinos", 5, resPartido3, equipo2);

// 🌟 EJEMPLO DE PARTIDO IMPAR: El equipo 1 se queda sin rivales en esta ronda y pasa automáticamente.
// Al no tener rivales ni jugarse sets, pasamos un array vacío [] de resultados y omitimos el último parámetro.
const partidoImpar = new Partido(equipo1, arb2, "2026-11-15", "12:00", "Club Padel Torremolinos", 3, []);

// 7. Agregamos al calendario todos los partidos (incluido el impar)
const miCalendario = new Calendario();
miCalendario.agregarPartido(partido1);
miCalendario.agregarPartido(partido2);
miCalendario.agregarPartido(partido3);
miCalendario.agregarPartido(partidoImpar);

// 8. Creamos los arrays de almacenamiento para el servicio genérico
const jugadores: Jugador[] = [j1, j2, j3, j4, j5, j6];
const partidos: Partido[] = [partido1, partido2, partido3, partidoImpar];

// 9. Mostramos los elementos utilizando la función genérica
getElementosArray<Jugador>("Jugadores", jugadores);
getElementosArray<Partido>("Partidos: ", partidos);

// 10. Probamos a calcular los ganadores para comprobar que el partido impar se gestiona correctamente
console.log("\n--- CALCULANDO ESTADÍSTICAS DE LA RONDA ---");
partido1.calcularGanador();
partidoImpar.calcularGanador(); // Mostrará el mensaje de paso automático sin romper el flujo
