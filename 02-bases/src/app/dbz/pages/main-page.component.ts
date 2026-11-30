import { Component } from '@angular/core';
import { Personaje } from '../interfaces/personaje';
import { DbzListaComponent } from '../components/dbz-lista/dbz-lista.component';
import { DbzAddPJComponent } from '../components/dbz-add-pj/dbz-add-pj.component';

@Component({
  selector: 'app-dbz-main-page',
  templateUrl: './main-page.component.html',
  imports: [DbzListaComponent, DbzAddPJComponent]
})

export class MainPageComponent {
  public personajes: Personaje[] = [{
    nombre: 'Krilin',
    fuerza: 990
  }, {
    nombre: 'Picolo',
    fuerza: 6900
  }, {
    nombre: 'Trunks',
    fuerza: 7900
  }];

  public onNewPersonaje(personaje: Personaje): void {

    this.personajes = [...this.personajes, personaje]

    console.log(this.personajes)
  }

  public onDeletePersonaje(index: number): void {
    this.personajes.splice(index, 1);
  }

}

