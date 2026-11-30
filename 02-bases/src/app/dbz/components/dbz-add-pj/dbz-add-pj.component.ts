import { JsonPipe } from '@angular/common';
import { Personaje } from './../../interfaces/personaje';
import { Component, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-dbz-add-pj',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  templateUrl: './dbz-add-pj.component.html',
  styleUrls: ['./dbz-add-pj.component.css']
})
export class DbzAddPJComponent {

  @Output()
  public onNewPersonaje: EventEmitter<Personaje> = new EventEmitter();
  public onEliminarPersonaje: EventEmitter<Personaje> = new EventEmitter();

  public personaje: Personaje = {
    nombre: '',
    fuerza: 0
  };


  public addPersonaje(): void {

    this.onNewPersonaje.emit(this.personaje);

    this.personaje = {
      nombre: '',
      fuerza: 0
    }

  }

}
