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
  indiceActual = 0;

  centros: CentroEducativo[] = [
    {
      nombre: 'IES Playamar',
      localidad: 'Torremolinos',
      familiasProfesionales: [
        'Informática y Comunicaciones',
        'Transporte y Mantenimiento de Vehículos',
      ],
      logoCentro: 'public/assets/logoPlayamar.jpeg',
    },
    {
      nombre: 'IES Jacarandá',
      localidad: 'Churriana (Málaga)',
      familiasProfesionales: [
        'Hostelería y Turismo',
        'Industrias Alimentarias',
      ],
      logoCentro: 'public/assets/logoJacaranda.jpeg',
    },
    {
      nombre: 'IES Arroyo de la Miel',
      localidad: 'Benalmádena',
      familiasProfesionales: [
        'Administración y Gestión',
        'Comercio y Marketing',
      ],
      logoCentro: 'public/assets/logoArroyo.jpeg',
    },
  ];

  pilaEliminados: CentroEducativo[] = [];

  get centroActual(): CentroEducativo | undefined {
    return this.centros[this.indiceActual];
  }

  anterior(): void {
    if (this.indiceActual > 0) {
      this.indiceActual--;
    }
  }

  posterior(): void {
    if (this.indiceActual < this.centros.length - 1) {
      this.indiceActual++;
    }
  }

  // Elimina el centro de la posición actual y lo envía a la pila de eliminados
  eliminarPosicion(): void {
    // Si el array está vacío (longitud 0), no hay nada que borrar y salimos
    if (!this.centros.length) return;

    // splice() borra 1 elemento en indiceActual y devuelve un array con lo eliminado;
    // con [borrado] extraemos directamente ese centro
    const [borrado] = this.centros.splice(this.indiceActual, 1);

    // push() añade el centro al final del array (cima de la pila) para que pop()
    // saque siempre el último en entrar (LIFO: Last In, First Out)
    this.pilaEliminados.push(borrado);

    // Si borramos el último elemento y el índice queda fuera de rango, retrocedemos uno
    // para evitar apuntar a una posición inexistente (out of bounds)
    if (this.indiceActual >= this.centros.length && this.indiceActual > 0) {
      this.indiceActual--;
    }
  }

  // Recupera el último centro eliminado de la pila y lo coloca en la posición actual
  insertarPosicion(): void {
    // pop() saca y devuelve el último elemento añadido a la pila (LIFO)
    const recuperado = this.pilaEliminados.pop();
    if (!recuperado) return; // Si la pila está vacía, no insertamos nada y salimos

    // splice() modifica directamente el array original (redimensionándolo e insertando
    // `recuperado` en indiceActual sin borrar nada, desplazando los demás elementos)
    this.centros.splice(this.indiceActual, 0, recuperado);
  }
}