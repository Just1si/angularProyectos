import { Jugador } from './Jugador';
import { Arbitro } from './Arbitro';

// como equipo realmente solo va a transportar datos, creamos una interfaz en vez de una nueva clase
interface Equipo {
    nombreEquipo: string;
    jugador1: Jugador;
    jugador2: Jugador;
    partidosGanados?: number; // establecemos partidosGanados como opcional porque al crearlos nunca habrán ganado ninguno
}


// creamos otra interfaz para los sets del partido
interface SetPartido {
    juegosEquipo1: number;
    juegosEquipo2: number;
}

class Partido {

    // creamos las propiedades 
    private equipo1: Equipo;
    private equipo2: Equipo;
    private arbitro: Arbitro;
    private fecha: string;
    private hora: string;
    private recinto: string;
    private pista: number;
    private resultado: SetPartido[];

    constructor(
        equipo1: Equipo,
        equipo2: Equipo,
        arbitro: Arbitro,
        fecha: string,
        hora: string,
        recinto: string,
        pista: number,
        resultado: SetPartido[]
    ) {
        this.equipo1 = equipo1;
        this.equipo2 = equipo2;
        this.arbitro = arbitro;
        this.fecha = fecha;
        this.hora = hora;
        this.recinto = recinto;
        this.pista = pista;
        this.resultado = resultado;
    }

    // creamos un método para calcular el ganador del partido 
    public calcularGanador(): void {
        let setsEquipo1 = 0;
        let setsEquipo2 = 0;

        // Recorremos el array de objetos SetPartido
        for (const set of this.resultado) {
            if (set.juegosEquipo1 > set.juegosEquipo2) {
                setsEquipo1++;
            } else if (set.juegosEquipo2 > set.juegosEquipo1) {
                setsEquipo2++;
            }
        }

        // Procesamos el resultado final e incrementamos estadísticas
        if (setsEquipo1 > setsEquipo2) {
            this.equipo1.partidosGanados = (this.equipo1.partidosGanados || 0) + 1;
            console.log(`El equipo ${this.equipo1.nombreEquipo} ha ganado al equipo ${this.equipo2.nombreEquipo} por ${setsEquipo1} sets a ${setsEquipo2}.`);
        } else if (setsEquipo2 > setsEquipo1) {
            this.equipo2.partidosGanados = (this.equipo2.partidosGanados || 0) + 1;
            console.log(`El equipo ${this.equipo2.nombreEquipo} ha ganado al equipo ${this.equipo1.nombreEquipo} por ${setsEquipo2} sets a ${setsEquipo1}.`);
        } else {
            console.log(`El partido entre ${this.equipo1.nombreEquipo} y ${this.equipo2.nombreEquipo} ha quedado en empate.`);
        }
    }

    public obtenerInformaciónCompleta(): string {
        // Si el método no existe por un problema de instancias de Vite, extraemos las propiedades directamente
        const nombreArb = typeof this.arbitro.getNombreCompleto === 'function'
            ? this.arbitro.getNombreCompleto()
            : `${(this.arbitro as any).nombre} ${(this.arbitro as any).apellidos}`;

        return `[${this.fecha} ${this.hora}] Pista ${this.pista} (${this.recinto}) | Árb: ${nombreArb}`;
    }


}

export { Partido }; export type { SetPartido, Equipo };

