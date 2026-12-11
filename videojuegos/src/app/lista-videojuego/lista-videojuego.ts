import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Videojuego } from '../Interfaz_Videojuego/Videojuego';

@Component({
  selector: 'app-lista-videojuego',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-videojuego.html',
  styleUrl: './lista-videojuego.css'
})
export class ListaVideojuego {
  @Input() public videojuegos: Videojuego[] = [];
  @Output() public eliminarVideojuego = new EventEmitter<string>();

  public getClasesFila(index: number, isFirst: boolean, isLast: boolean): Record<string, boolean> {
    const esUnico = isFirst && isLast;
    const esUltimoConPrioridad = isLast || esUnico;
    const esPrimero = isFirst && !esUltimoConPrioridad;
    const esImparIntermedio = !isFirst && !isLast && index % 2 !== 0;

    return {
      'fila-primero': esPrimero,
      'fila-ultimo': esUltimoConPrioridad,
      'fila-impar': esImparIntermedio
    };
  }

  public onEliminar(id: string | undefined): void {
    if (!id) {
      return;
    }
    this.eliminarVideojuego.emit(id);
  }
}