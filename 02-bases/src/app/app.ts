import { Component, signal } from '@angular/core';
import { ContadorComponent } from './contador/contador';
import { HeroesModule } from './heroes/components/heroes.module';

@Component({
  imports: [HeroesModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  public title: string = ' Listas de Héroes';
}

