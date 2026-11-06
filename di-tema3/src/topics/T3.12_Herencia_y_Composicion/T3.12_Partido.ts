import { Jugador } from './T3.12_Jugador';
import { Arbitro } from './T3.12_Arbitro';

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
    private equipo2?: Equipo;
    private arbitro: Arbitro;
    private fecha: string;
    private hora: string;
    private recinto: string;
    private pista: number;
    // usamos un array de setPartido para poder poner exactamente el resultado numérico de cada set para luego poder calcular el ganador o si se necesita, mostarr el resultado concreto 
    private resultado: SetPartido[];

    constructor(
        equipo1: Equipo,
        arbitro: Arbitro,
        fecha: string,
        hora: string,
        recinto: string,
        pista: number,
        resultado: SetPartido[],
        equipo2?: Equipo

    ) {
        this.equipo1 = equipo1;
        this.arbitro = arbitro;
        this.fecha = fecha;
        this.hora = hora;
        this.recinto = recinto;
        this.pista = pista;
        this.resultado = resultado;
        this.equipo2 = equipo2;

    }


    // creamos un método para calcular el ganador del partido 
    public calcularGanador(): void {
        // 1. Control de seguridad: Si no hay rival, se sale de la función inmediatamente
        if (!this.equipo2) {
            console.log(`El equipo ${this.equipo1.nombreEquipo} pasa de ronda automáticamente por descanso (ronda impar).`);
            return;
        }

        let setsEquipo1 = 0;
        let setsEquipo2 = 0;

        // Recorremos los sets jugados
        for (const set of this.resultado) {
            if (set.juegosEquipo1 > set.juegosEquipo2) {
                setsEquipo1++;
            } else if (set.juegosEquipo1 < set.juegosEquipo2) {
                setsEquipo2++;
            }
        }

        // 2. Al haber verificado arriba que 'this.equipo2' existe, aquí ya no fallará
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


    // usamos este método para mostrar toda la información del partido
    public obtenerInformaciónCompleta(): string {

        const nombreEquipo1 = `${this.equipo1.jugador1.getNombre()} y ${this.equipo1.jugador2.getNombre()}`;

        const nombreEquipo2 = this.equipo2 ? `${this.equipo2.jugador1.getNombre} y ${this.equipo2.jugador2.getNombre}` : "Descansa (Ronda Impar)";

        const arbitroNombre = this.arbitro.getNombreCompleto();

        const arbitroDireccion = this.arbitro.getDireccion();

        return `[${this.fecha} ${this.hora}] Pista ${this.pista} (${this.recinto}) | ` +
            `Emparejamiento: [${this.equipo1.nombreEquipo} (${nombreEquipo1})] VS [${this.equipo2?.nombreEquipo ?? 'N/A'} (${nombreEquipo2})] | ` +
            `Árbitro: ${arbitroNombre} (${arbitroDireccion})`;

    }

}

export { Partido }; export type { SetPartido, Equipo };

