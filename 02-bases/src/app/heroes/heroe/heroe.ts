import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  imports: [NgIf],
  selector: 'app-heroe',
  styleUrl: './heroe.css',
  templateUrl: './heroe.html',
})
export class Heroe {

  public nombre: string = "Son Goku";
  public edad: number = 3;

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
    this.edad = 35;
  }
}
