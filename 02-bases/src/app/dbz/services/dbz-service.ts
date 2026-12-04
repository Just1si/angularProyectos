import { Personaje } from './../interfaces/personaje';
import { Injectable } from '@angular/core';
import { v4 as uuid } from 'uuid';

@Injectable({ providedIn: 'root' })
export class DBZService {
  constructor() { }
  public personajes: Personaje[] = [
    {
      id: uuid(),
      nombre: 'Krilin',
      fuerza: 990
    }, {
      id: uuid(),
      nombre: 'Picolo',
      fuerza: 6900
    }, {
      id: uuid(),
      nombre: 'Trunks',
      fuerza: 7900
    }];

  public addPersonaje(personaje: Personaje): void {

    this.personajes = [...this.personajes, personaje]

    console.log(this.personajes)
  }

  public deletePersonajeByID(id: string) {
    this.personajes = this.personajes.filter(personaje => personaje.id !== id);
  }

}
