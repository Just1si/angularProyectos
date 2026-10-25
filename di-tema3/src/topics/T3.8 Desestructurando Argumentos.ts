interface Producto {
    descripcion: string;
    precio: number;
}

const telefono: Producto = {
    descripcion: 'iPhone 15 Pro',
    precio: 1000
};

const tablet: Producto = {
    descripcion: 'iPad Air 3',
    precio: 500
};

interface CalculaImpuestoOpciones {
    impuesto: number;
    productos: Producto[];
}


// En lugar de recibir un objeto genérico extraemos 
// directamente impuesto y productos

function calculaImpuesto({ impuesto, productos }: CalculaImpuestoOpciones): [number, number] {
    let total = 0;

    // recorremos el array con un forEach y desestructuramos cada 
    // elemento para quedarnos únicamente con el precio

    productos.forEach(({ precio }) => {
        total += precio;
    });

    return [total, total * impuesto];
}

const carritoCompra = [telefono, tablet];
const impuesto = 0.21;


// como la función devuelve un array con dos valores, en lugar de guardarlo 
// en una variable genérica y usar índices (como haríamos en java), desestructuramos 
// el resultado directamente en variables con nombres que nos ayuden a entender el significado de cada valor

const [totalCompra, totalImpuesto] = calculaImpuesto({
    productos: carritoCompra,
    impuesto 
});

console.log("Ejercicio 3.8: Desestructurando Argumentos");
console.log('Total:', totalCompra);
console.log('Impuesto:', totalImpuesto);

export {};