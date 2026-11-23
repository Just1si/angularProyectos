import { Component, signal } from '@angular/core';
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
  public title: string = ' Listas de Héroes';
}

