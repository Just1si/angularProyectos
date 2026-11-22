import { Component } from '@angular/core';

@Component({
  selector: 'app-heroe',
  standalone: false,
  styleUrl: './heroe.css',
  templateUrl: './heroe.html',
})
export class Heroe {

  public nombre: string = "Goku";
  public edad: number = 34;

  public get NombreCapitalizado(): string {
    return this.nombre.toUpperCase();
  }

  public getDescripcionHeroe(): string {
    return `${this.nombre} - ${this.edad}`;
  }

  private getNombrePrivado(): string {
    return 'Kakarot';
  }

  public cambiarNombre(): void {
    this.nombre = "Vegeta";

  }
  public cambiarEdad(): void {
    this.edad = 38;
  }
}
