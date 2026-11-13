
1. Funciones(Métodos)

En TypeScript, las funciones dentro de una clase se denominan métodos.
• Definición y tipado: Se definen indicando su visibilidad(public, private), los parámetros que reciben con su tipo, y el tipo de valor que devuelven tras los dos puntos(: void, : Partido[], etc.).
• En tu código: Tienes agregarPartido(partido: Partido): void que recibe un objeto y no devuelve nada, y mostrarCalendario(): void que ejecuta una acción de logueo.También se hace una llamada al método partidoActual.obtenerInformaciónCompleta().

2. Arrays

Un array es una estructura de datos ordenada para almacenar múltiples elementos del mismo tipo.
• Declaración y operaciones: En TypeScript se tipan usando los corchetes(ej.Partido[]).Para añadir elementos se utiliza el método nativo.push(), y se puede conocer su tamaño mediante la propiedad.length.
• En tu código: El atributo private partidos: Partido[]; guarda la lista.En el constructor se inicializa como un array vacío[].En agregarPartido usas this.partidos.push(partido) y en el bucle for recorres su longitud con this.partidos.length para acceder a cada elemento mediante su índice this.partidos[i].

3. Constructor

El constructor es un método especial que se ejecuta automáticamente al crear una nueva instancia de la clase(usando la palabra clave new).
• Propósito: Su función principal es inicializar los atributos del objeto para que empiece en un estado válido.
• En tu código: El constructor() no recibe parámetros e inicializa el array de partidos vacío(this.partidos = []), asegurando que no sea undefined cuando la temporada comience.

4. Desestructuración(Objetos y Arrays)

La desestructuración es una sintaxis de JavaScript / TypeScript que permite "desempaquetar" valores de arrays o propiedades de objetos en variables distintas de forma rápida.Aunque no se usa explícitamente en tu código, se podría aplicar perfectamente en el método mostrarCalendario:
• De Objetos(Ejemplo): Si quisieras extraer propiedades directamente de partidoActual sin llamarlo repetidamente: typescript
// En lugar de usar partidoActual.local y partidoActual.visitante
const { local, visitante } = partidoActual; 
Usa el código con precaución.
• De Arrays(Ejemplo): Si quisieras extraer, por ejemplo, los dos primeros partidos del calendario: typescript
const [primerPartido, segundoPartido] = this.partidos;
Usa el código con precaución.

5. Herencia

La herencia permite a una clase(clase hija) adquirir las propiedades y métodos de otra clase(clase padre), promoviendo la reutilización de código mediante la palabra clave extends.
• En tu código: No hay herencia aplicada en esta clase concreta.Calendario es una clase independiente.Sin embargo, conceptualmente:
	• Podrías tener una clase padre Competicion y que CalendarioLiga o CalendarioEliminatorias heredaran de ella.
	• También se ve una relación de Asociación / Agregación(no herencia): un Calendario tiene Partidos, pero un Calendario no es un Partido.