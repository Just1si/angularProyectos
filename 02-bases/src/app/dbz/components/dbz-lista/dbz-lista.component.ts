import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-dbz-lista',
  templateUrl: './dbz-lista.component.html',
  styleUrls: ['./dbz-lista.component.css'],
  standalone: false
})

export class DbzListaComponent {

  @Output()
  public onDelete: EventEmitter<string> = new EventEmitter();

  @Input('miLista')
  public listaPersonajes: Personaje[] = [{
    id: '',
    nombre: 'Default',
    fuerza: 0
  }];

  public borrarPersonaje(id: string): void {
    this.onDelete.emit(id);
    console.log("Personaje Eliminado.")
  }



}


