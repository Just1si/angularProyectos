import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContadorComponent } from './contador/contador';

@Component({
  imports: [RouterOutlet, ContadorComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // creamos una constante para el título
  public title: string = "Isidoro Abad";
  //constante para el contador
  public contador: number = 10;

  //escribimos los métodos
  incrementarPor(): void {
    this.contador += 1;
  }
  decrementarPor(): void {
    this.contador -= 1;
  }
  // reset para establecer su valor en 0
  reset(): void {
    this.contador = 0
  }

}

