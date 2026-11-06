// recibimos dos parámetros tipo number y devolvemos una cadena de texto con su suma
function suma(a: number, b: number) {

    /*  como somos unos programadores avispados y sabemos que nuestros 
     usuarios no son la cerilla que más arde, creamos una constante
     auxiliar para comprobar si el usuario ha introducido un segundo
     valor que, en caso negativo, es sustituido por el primer valor introducido
     obligatoriamente, ejecutando la operación con dos veces el primer valor introducido 

    **/
    const operandoB = b ?? a;
    return `${a} + ${operandoB} = ${a + operandoB}`

}
// recibimos dos parametros tipo number y devolvemos una cadena de texto con su resta 
function resta(a: number, b: number) {

    return `${a} - ${b} = ${a - b}`
}
// recibimos dos parametros number y devolvemos una cadena de texto con su producto
function multiplicar(a: number, b: number) {

    return `${a} * ${b} = ${a * b}`

}
/*
recibimos dos parámetros tipo number y devolvemos su división en una cadena de texto 
para controlar la división por 0 creamos un if y recogemos la excepción 
*/
function division(a: number, b: number) {

    if (b == 0) {
        throw new Error(`No es posible dividir por 0 \nOperación: ${a}/${b}`);
    }
    return `${a} / ${b} = ${a / b}`
}

const a: number = 4;
const b: number = 16;

console.log(`Números: ${a}, ${b}`)
console.log(`${suma(a)} \nEn esta opción solo introducimos el primer parámetro y dejamos que la función maneje los undefined con ??`);
console.log(resta(a, b));
console.log(multiplicar(a, b));
console.log(division(a, 0));
