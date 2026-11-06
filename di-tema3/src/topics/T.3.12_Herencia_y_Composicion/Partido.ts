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
    // usamos un array de setPartido para poder poner exactamente el resultado numérico de cada set para luego poder calcular el ganador o si se necesita, mostarr el resultado concreto 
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

        // Recorremos el array de objetos SetPartido y comprobamos si los set del equipo 1 son mayores que el equipo 2, si es así, sumamos 1 al set del equipo 1
        // si no es así, y como no se permiten los empates en el tenis, sumamos 1 a los sets del equipo 2
        for (const set of this.resultado) {
            if (set.juegosEquipo1 > set.juegosEquipo2) {
                setsEquipo1++;
            } else if (set.juegosEquipo1 < set.juegosEquipo2) { // comprobación necesaria para determinar que no hay empate
                setsEquipo2++;
            }
        }

        // calculamos el resultado final e incrementamos estadísticas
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
        const arbitroNombre = this.arbitro.getNombreCompleto();
        return `[${this.fecha} ${this.hora}] Pista ${this.pista} (${this.recinto}) | Árbitro: ${arbitroNombre}`;
    }

}

export { Partido }; export type { SetPartido, Equipo };

