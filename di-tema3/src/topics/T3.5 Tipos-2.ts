/*
    ===== Código de TypeScript =====
*/

// se nos proporciona directamente la creación de un objeto superHeroe 
// tenemos primero que definir la interfaz SuperHero para definir sus atributos

//cuando escribimos la interfaz SuperHero nos damos cuenta de que "Address" es, en sí mismo un objeto, por lo que 
// también tenemos que definir su interfaz
interface Address {
    calle: string;
    pais: string;
    ciudad: string;
}


interface SuperHero {

    name: string;
    age: number;
    // vemos que en el objeto, el campo "address" tiene subcampos por lo que 
    // lo único con sentido es que sea también un objeto, por lo que debemos definir su interfaz
    address: Address;
    // también tenemos que definir el método de flecha de showAddress() DENTRO de la interfaz para que ts
    // lo reconozca cuando lo apliquemos en la construcción del objeto
    showAddress: () => string;
}


const superHeroe: SuperHero = {
    name: 'Spiderman',
    age: 30,
    address: {
        calle: 'Main St',
        pais: 'USA',
        ciudad: 'NY'
    },

    showAddress() {
        return this.name + ', ' + this.address.ciudad + ', ' + this.address.pais;
    }
}


const address = superHeroe.showAddress();
console.log(address);




export { };