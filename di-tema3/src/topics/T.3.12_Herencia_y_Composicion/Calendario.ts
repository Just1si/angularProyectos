import { Partido } from './Partido';

class Calendario {
    // Definimos el listado indefinido de partidos
    private partidos: Partido[];

    // El constructor inicializa el calendario. Puede empezar vacío o con partidos previos.
    constructor(partidosIniciales: Partido[] = []) {
        this.partidos = partidosIniciales;
    }

    // Método para añadir un partido individual al calendario de la liga
    public agregarPartido(partido: Partido): void {
        this.partidos.push(partido);
    }

    public mostrarCalendario(): void {
        this.partidos.forEach((partido, index) => {
            // Imprime los datos de espacio-tiempo en una línea
            console.log(`J${index + 1}: ${partido.obtenerInformaciónCompleta()}`);
            // Imprime la frase de quién ha ganado justo debajo
            partido.calcularGanador();
        });
    }



}


export { Calendario };
