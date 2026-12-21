import { Component } from '@angular/core';
import {v4 as uuid} from 'uuid';


export interface CentroEducativo {
  id: string,
  nombre: string;
  localidad: string;
  familiasProfesionales: string[];
  logoCentro: string;
}

@Component({
  imports: [],
  selector: 'app-centro',
  styleUrl: './centro.css',
  templateUrl: './centro.html',
})
export class Centro {

  constructor(){}

  public centros: CentroEducativo[] = [
    {
      id: uuid(),
      nombre: 'IES Playamar',
      localidad: 'Torremolinos',
      familiasProfesionales: [
        'Informática y Comunicaciones',
        'Transporte y Mantenimiento de Vehículos',
      ],
      logoCentro: 'public/assets/logoPlayamar.jpeg',
    },
    {
      id: uuid(),
      nombre: 'IES Jacarandá',
      localidad: 'Churriana (Málaga)',
      familiasProfesionales: [
        'Hostelería y Turismo',
        'Industrias Alimentarias',
      ],
      logoCentro: 'public/assets/logoJacaranda.jpeg',
    },
    {
      id: uuid(),
      nombre: 'IES Arroyo de la Miel',
      localidad: 'Benalmádena',
      familiasProfesionales: [
        'Administración y Gestión',
        'Comercio y Marketing',
      ],
      logoCentro: 'public/assets/logoArroyo.jpeg',
    },
  ];

}
