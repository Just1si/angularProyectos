import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-centro',
  styleUrl: './centro.css',
  templateUrl: './centro.html',
})
export class Centro {
  public nombre: string = 'IES Playamar';
  public localidad: string = 'Torremolinos';
  public familiasProfesionales: string[] = [
    'Informática y Comunicaciones',
    'Transporte y Mantenimiento de Vehículos'
  ];
  public logoCentro: string = 'assets/logoPlayamar.jpeg';

  cambiarCentro(): void {
    this.nombre = 'IES Jacarandá';
    this.localidad = 'Churriana (Málaga)';
    this.familiasProfesionales = ['Hostelería y Turismo', 'Industrias Alimentarias'];
    this.logoCentro = 'assets/logoJacaranda.jpeg';
  }

  resetearCentro(): void {
    this.nombre = 'IES Playamar';
    this.localidad = 'Torremolinos';
    this.familiasProfesionales = [
      'Informática y Comunicaciones',
      'Transporte y Mantenimiento de Vehículos'
    ];
    this.logoCentro = 'assets/logoPlayamar.jpeg';
  }
}
