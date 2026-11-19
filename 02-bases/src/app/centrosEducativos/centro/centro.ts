import { Component } from '@angular/core';

export interface CentroEducativo {
  nombre: string;
  localidad: string;
  familiasProfesionales: string[];
  logoCentro: string;
}

@Component({
  imports: [],
  selector: 'app-centro',
  styleUrl: './centro.css',
  templateUrl: './centro.html',
})
export class Centro {
  // Índice del centro seleccionado actualmente
  public indiceActual: number = 0;

  // Listado principal de centros
  public centros: CentroEducativo[] = [
    {
      nombre: 'IES Playamar',
      localidad: 'Torremolinos',
      familiasProfesionales: [
        'Informática y Comunicaciones',
        'Transporte y Mantenimiento de Vehículos',
      ],
      logoCentro: 'assets/logoPlayamar.jpeg',
    },
    {
      nombre: 'IES Jacarandá',
      localidad: 'Churriana (Málaga)',
      familiasProfesionales: [
        'Hostelería y Turismo',
        'Industrias Alimentarias',
      ],
      logoCentro: 'assets/logoJacaranda.jpeg',
    },
    {
      nombre: 'IES Arroyo de la Miel',
      localidad: 'Benalmádena',
      familiasProfesionales: [
        'Administración y Gestión',
        'Comercio y Marketing',
      ],
      logoCentro: 'assets/logoArroyo.jpeg',
    },
  ];

  // PILA donde se almacenan los centros eliminados (LIFO)
  public pilaEliminados: CentroEducativo[] = [];

  // Getter para obtener el centro actual de forma limpia en el HTML
  get centroActual(): CentroEducativo | undefined {
    return this.centros[this.indiceActual];
  }

  // Navegar hacia atrás
  anterior(): void {
    if (this.indiceActual > 0) {
      this.indiceActual--;
    }
  }

  // Navegar hacia adelante
  posterior(): void {
    if (this.indiceActual < this.centros.length - 1) {
      this.indiceActual++;
    }
  }

  // ELIMINAR: Saca el centro con splice() y lo mete en la pila con push()
  eliminarPosicion(): void {
    if (this.centros.length === 0) return;

    // splice devuelve un array con los elementos eliminados; tomamos el [0]
    const eliminado = this.centros.splice(this.indiceActual, 1)[0];

    if (eliminado) {
      this.pilaEliminados.push(eliminado);
    }

    // Ajustar el índice si eliminamos el último elemento de la lista
    if (this.indiceActual >= this.centros.length && this.indiceActual > 0) {
      this.indiceActual--;
    }
  }

  // INSERTAR: Saca el último centro de la pila con pop() y lo mete en la posición actual con splice()
  insertarPosicion(): void {
    if (this.pilaEliminados.length === 0) return;

    const centroRecuperado = this.pilaEliminados.pop();

    if (centroRecuperado) {
      this.centros.splice(this.indiceActual, 0, centroRecuperado);
    }
  }
}
