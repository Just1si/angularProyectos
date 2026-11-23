import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContadorComponent } from './contador/contador';
import { Heroe } from './heroes/heroe/heroe';
import { Centro } from './centrosEducativos/centro/centro';
import { DbzAddPJComponent } from './dbz/components/dbz-add-pj/dbz-add-pj.component';
import { DbzListaComponent } from './dbz/components/dbz-lista/dbz-lista.component';
import { MainPageComponent } from './dbz/pages/main-page.component';

@Component({
  imports: [RouterOutlet, Centro, Heroe, DbzAddPJComponent, DbzListaComponent, MainPageComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  public title: string = 'Centros educativos';
}

