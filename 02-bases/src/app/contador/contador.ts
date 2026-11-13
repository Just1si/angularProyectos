import { Component } from "@angular/core";

@Component({
  selector: 'app-contador',
  template: `
<hr>
<br>
<h3>Práctica 4.2: Crear componentes e importarlos</h3>
<!-- creamos un parrafo h3 donde llamamos al valor de Contador -->
<h3>Contador: {{ contador }}</h3>
<h3>Paso: {{valorPaso}}</h3>
<!-- creamos unos botones con button click y, dentro de las comillas, escribimos el
 nombre del método a invocar. Después y fuera de las comillas y el cierre, el texto que
 se muestra en el botón-->
<button (click)="incrementarPor( valorPaso)">+</button>
<button (click)="decrementarPor( valorPaso)">-</button>
<button (click)="reset()">reset</button>
`,
  standalone: true,

})

export class ContadorComponent {
  private valorInicial = 10;
  // creamos una constante para el título
  public title: string = "Isidoro Abad";
  //constante para el contador
  public contador: number = this.valorInicial;
  public valorPaso: number = 15;

  //escribimos los métodos
  incrementarPor(paso: number): void {
    this.contador += paso;
  }
  decrementarPor(paso: number): void {
    this.contador -= paso;
  }
  // reset para establecer su valor en 0
  reset(): void {
    this.contador = this.valorInicial;
  }



}
