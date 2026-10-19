function sumerNumerosSinDefinirNada() { // mala práctica

}

function sumarNumerosSinTipos(a, b) // mala practica, usar "any" es mala práctica, debería solo usarlo bajo circunstancias concretas: la desesperación absoluta
{

}

function sumarNumeros(a: number, b: number): number { //en las funciones, aunque en javascript puede no tiparse, en ts es muy aconsejable 
    return a + b; // el return sobreentiende que devolvemos un number, no necesitamos crear una variable, tiparla y devolvarla con el resultado
}

const resultado: number = sumarNumeros(1, 7);

console.log(resultado); // tipar las funciones facilita que ts no de errores (quién lo hubiera imaginado)

// Las funciones de "flecha" 

const sumarNumerosFlecha = (a: number, b: number): string => {
    // return (a+b).toString();
    return `Aqui dentro puede haber texto, llamadas a funciones u operaciones.\nEn este caso ${a} + ${b}= ${a + b}`; // en este tipo de funciones flecha, pueden usarse parametros directamente para devolver un resultado usando las comilla inclinadas ``, que son distintas a las comillas simples '' NO CONFUNDIR
}

// pueden también crearse funciones con parámetros opcionales usando "?" igual que en la creación de interfaces y objetos
function multiplicar(primerNumero: number, segundoNumero: number, tercerNumero?: number) {
    return `Resultado de función con parámetros opcionales: ${primerNumero} * ${segundoNumero} * ${tercerNumero} = ${primerNumero * segundoNumero * tercerNumero}`;
}

const resultado3: number = multiplicar(2, 4, 8);

const resultado2 = sumarNumerosFlecha(10, 23);
console.log(resultado2);
console.log(resultado3);

export { }
