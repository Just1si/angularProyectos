// tenemos que crear una función genérica para poder reutilizarla para todos los elementos que tenemos en el proyecto
// para eso creamos una función que recibe un array cualquiera de elementos y acceda a 
// cada posición del array con un forEach
export function getElementosArray<T>(titulo: string, elementos: T[]): void {
    console.log(`\n${titulo}`);
    elementos.forEach((elemento, indice) => {
        console.log(`[${indice}]:`, elemento);
    });
}