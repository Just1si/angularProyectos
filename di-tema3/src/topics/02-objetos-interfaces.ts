interface Personaje {

    nombre: string;
    puntos_de_vida: number;
    habilidades: string[],
    procedencia?: string; //opcional: se le pone ANTES de los dos puntos porque es un caracter reservado para indicar que puede existir o no
}

const Detectiu: Personaje = {
    nombre: 'Detectiu',
    puntos_de_vida: 100,
    habilidades: ['Investigar', 'Rayo láser'],
    procedencia: "La Rosalia"
}

Detectiu.procedencia = "Aquelarre";

console.log(Detectiu);

console.table(Detectiu);

console.log(JSON.stringify(Detectiu, null, 2));


const appDiv = document.querySelector<HTMLDivElement>('#app');

if (appDiv) {
    // 1. Creamos la lista de habilidades como texto HTML plano primero
    const listaHabilidades = Detectiu.habilidades
        .map(hab => `<li>${hab}</li>`)
        .join('');

    // 2. Inyectamos todo limpiamente en el HTML
    appDiv.innerHTML = `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
            <h1>Personaje: ${Detectiu.nombre}</h1>
            <p><strong>Puntos de vida:</strong> ${Detectiu.puntos_de_vida}</p>
            <p><strong>Procedencia:</strong> ${Detectiu.procedencia || 'Desconocida'}</p>
            
            <h3>Habilidades:</h3>
            <ul>
                ${listaHabilidades}
            </ul>
        </div>
    `;
}

export { }

