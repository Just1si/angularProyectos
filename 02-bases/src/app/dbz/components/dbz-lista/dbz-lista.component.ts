import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-dbz-lista',
  templateUrl: './dbz-lista.component.html',
  styleUrls: ['./dbz-lista.component.css']
})

export class DbzListaComponent {
  @Input('miLista')
  public listaPersonajes: Personaje[] = [{
    nombre: 'Default',
    fuerza: 0
  }];

  @Output()
  public onDelete: EventEmitter<number> = new EventEmitter();

  public onDeletePersonaje(index: number): void {
    this.onDelete.emit(index);
  }


}


