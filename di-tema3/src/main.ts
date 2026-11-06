// importamos el archivo de estilos CSS
import './style.css'
// importamos archivo de prácticas
// import './topics/03-Objetos-e-Interfaces'
// import './topics/04-funciones2.0.ts'
//import './topics/T3.4 Trabajando con funciones'
//import './topics/05-Funciones2.0'
//import './topics/06-Desestructuracion-de-Objetos'
//import './topics/T3.6 Desestructurando-Objetos'
// import './topics/T3.7-Desestructurando-Arrays'
//import './topics/T3.8 Desestructurando Argumentos'
//import './topics/T3.9.2 t9 modulo-alumnos.ts'
import './topics/T3.12_Herencia_y_Composicion/T3.12_main'
//import './topics/Ejemplos_Clase/17-Decoradores'

// buscamos el div con id 'app' que hay en index.html
const appDiv = document.querySelector<HTMLDivElement>('#app')!;

// le metemos el contenido HTML que queramos mostrar
appDiv.innerHTML = `
  <div style="font-family: Arial, sans-serif; padding: 20px;">
    <h1>Prácticas de TypeScript - DAM</h1>
    <h2>Tema 3: Objetos e Interfaces</h2>
    <p> (F12) para ver la tabla en la consola del navegador</p>
    
    <div id="resultado">

    </div>
    <div id="resultado">
     </div>
  </div>
`;