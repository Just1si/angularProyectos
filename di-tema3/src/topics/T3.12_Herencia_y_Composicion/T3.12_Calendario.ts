import { Partido } from './T3.12_Partido';

// un calendario es, esencialmente, una sucesión de partidos en unas fechas determinadas, por lo que 
// su atributo principal debería ser una lista de partidos (o un array de partidos para no volvernos locos)
class Calendario {
    private partidos: Partido[];

    constructor() {
        // Inicializamos el array vacío porque al inicio de temporada no se ha jugado ningún partido todavía
        this.partidos = [];
    }

    // recibimos un partido y usamos push como en los ArrayList de java para ir sumando partidos 
    // como si de una pila se tratase
    public agregarPartido(partido: Partido): void {
        this.partidos.push(partido);
    }

    public mostrarCalendario(): void {
        for (let i = 0; i < this.partidos.length; i++) {
            const partidoActual = this.partidos[i];

            console.log(`Jornada${i + 1}: ${partidoActual.obtenerInformaciónCompleta()}`);
            partidoActual.calcularGanador();
        }
    }
}

export { Calendario };