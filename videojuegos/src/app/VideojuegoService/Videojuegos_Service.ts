import {Videojuego} from '../Interfaz_Videojuego/Videojuego';
import {v4 as uuid} from 'uuid';
import {Injectable} from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class VideojuegosService{

    public _listaVideojuegos: Videojuego[] = [
        {
            id: uuid(),
            nombre: 'Minecraft',
            precio: 59.99
        },
        {
            id: uuid(),
            nombre: 'GTA VI',
            precio: 69.99
        },
        {
            id: uuid(),
            nombre: 'FIFA 24',
            precio: 49.99
        },
        {
            id: uuid(),
            nombre: 'Age of Empires IV',
            precio: 39.99
        }
    ];

    public get listaVideojuegos(): Videojuego[] {
        return [...this._listaVideojuegos];
    }

    public eliminarVideojuego(id: string): void {
        this._listaVideojuegos = this._listaVideojuegos.filter(videojuego => videojuego.id !== id);
    }

    public agregarVideojuego(videojuego: Videojuego): void{

        const nuevoVideojuego: Videojuego = {
            ...videojuego,
            id: uuid()
        };
        this._listaVideojuegos.push(nuevoVideojuego);

    }


}