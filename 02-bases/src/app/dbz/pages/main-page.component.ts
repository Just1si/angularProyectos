import { DBZService } from './../services/dbz-service';
import { Component } from '@angular/core';
import { Personaje } from '../interfaces/personaje';

@Component({
  selector: 'app-dbz-main-page',
  templateUrl: './main-page.component.html',
  standalone: false
})

export class MainPageComponent {
  constructor(
    // el modificador DEBE ser private y no public
    private DBZService: DBZService
  ) {

  }

  get personajes(): Personaje[] {
    return this.DBZService.personajes;
  }

  onDeletePersonaje(id: string): void {
    this.DBZService.deletePersonajeByID(id);
  }


  onNewPersonaje(personaje: Personaje): void {
    this.DBZService.addPersonaje(personaje);
  }

}

