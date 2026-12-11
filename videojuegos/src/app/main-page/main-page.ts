import { Component } from '@angular/core';
import { Videojuego } from '../Interfaz_Videojuego/Videojuego';

import { VideojuegosService } from '../VideojuegoService/Videojuegos_Service';

import { AddVideojuego } from '../add-videojuego/add-videojuego';
import { ListaVideojuego } from '../lista-videojuego/lista-videojuego';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [AddVideojuego, ListaVideojuego],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css'
})
export class MainPage {
  constructor(private videojuegosService: VideojuegosService) {}

  public get videojuegos(): Videojuego[] {
    return this.videojuegosService.listaVideojuegos;
  }

  public onNuevoVideojuego(videojuego: Videojuego): void {
    this.videojuegosService.agregarVideojuego(videojuego);  }

  public borrarJuego(id: string): void {
    const restantes = this.videojuegosService.eliminarVideojuego(id);
    console.log('ID eliminado:', id);
    console.log('Videojuegos restantes:', restantes);
  }
}