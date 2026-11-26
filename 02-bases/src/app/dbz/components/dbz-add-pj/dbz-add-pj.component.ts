import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-dbz-add-pj',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './dbz-add-pj.component.html',
  styleUrls: ['./dbz-add-pj.component.css']
})
export class DbzAddPJComponent {

  public onNuevoPersonaje = output<Personaje>();

  public personaje: Personaje = {
    nombre: '',
    fuerza: 0
  }

  public agregarPersonaje(): void {
    this.onNuevoPersonaje.emit({ ...this.personaje });
    this.personaje = {
      nombre: '',
      fuerza: 0
    };

  }

}
