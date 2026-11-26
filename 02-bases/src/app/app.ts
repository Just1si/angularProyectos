import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroesModule } from './heroes/components/heroes.module';
import { DbzModule } from './dbz/dbz.module';

@Component({
  imports: [RouterOutlet, HeroesModule, DbzModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  public title: string = ' Listas de Héroes';
}
