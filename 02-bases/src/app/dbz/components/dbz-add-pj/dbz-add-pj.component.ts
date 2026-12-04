import { Personaje } from './../../interfaces/personaje';
import { Component, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
@Component({
  selector: 'app-dbz-add-pj',
  standalone: false,
  templateUrl: './dbz-add-pj.component.html',
  styleUrls: ['./dbz-add-pj.component.css']
})
export class DbzAddPJComponent {

  @Output()
  public onNewPersonaje: EventEmitter<Personaje> = new EventEmitter();

  public personaje: Personaje = {
    id: '',
    nombre: '',
    fuerza: 0
  };


  public addPersonaje(): void {
    if (this.personaje.nombre.length === 0) return

    this.onNewPersonaje.emit(this.personaje);

    this.personaje = {
      id: '',
      nombre: '',
      fuerza: 0
    }


  }


}
