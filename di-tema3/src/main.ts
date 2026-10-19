// importamos el archivo de estilos CSS
import './style.css'
// importamos archivo de prácticas
import './topics/03-Objetos-e-Interfaces'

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