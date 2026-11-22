import { Component } from "@angular/core";

@Component({
    selector: 'app-lista',
    standalone: false,
    styleUrl: './lista.css',
    templateUrl: './lista.html',
})

// creamos la clase LISTA y, como solo es una lista de nombre
// definimos el único atributo como una lista de 
// nombre de personajes de anime 
// del mejor shonnen jamás creado
export class Lista {

    public nombreHeroes: string[] = [
        'Luffy',
        'Zoro',
        'Nami',
        'Ussop',
        'Sanji',
        'Chopper',
        'Franky',
        'Robin',
        'Brook',
        'Jimbey',
    ];

}