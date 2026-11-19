import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContadorComponent } from './contador/contador';
import { Heroe } from './heroes/heroe/heroe';
import { Centro } from './centrosEducativos/centro/centro';

@Component({
  imports: [RouterOutlet, Centro, Heroe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  public title: string = 'Centros educativos';
}

