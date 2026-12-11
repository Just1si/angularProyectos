import { Component, EventEmitter, Output } from '@angular/core';
import {Videojuego} from '../Interfaz_Videojuego/Videojuego';
import {FormsModule} from '@angular/forms';


@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-add-videojuego',
  styleUrl: './add-videojuego.css',
  templateUrl: './add-videojuego.html',
})
export class AddVideojuego {
  @Output() public agregarVideojuego: EventEmitter<Videojuego> = new EventEmitter<Videojuego>();

  public nombre: string = '';
  public precio: number = 0;

  public onAgregarVideojuego(): void {
    const nombreLimpio = this.nombre.trim();

    if (!nombreLimpio || this.precio <= 0) {
      return;
    }

    this.agregarVideojuego.emit({
      id: '',
      nombre: nombreLimpio,
      precio: this.precio
    });

    this.nombre = '';
    this.precio = 0;
  }

}
