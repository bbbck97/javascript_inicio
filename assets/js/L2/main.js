// EJERCICIO 1: CLASIFICACIÓN POR EDAD (ANTONIA)

// El usuario - su edad
const nombre = "Antonia";
let edad = 3;
// Valores falsies: 0, null, undefined, ""
// Valores truthy: "contenido", {}, []

// Validación del nombre
if (nombre === "") {
    console.log('El nombre no está definido');
} else {
    console.log('El nombre es: ' + nombre);
}

// Lógica de edades
if (!edad && edad !== 0) { // Validamos que la edad sea un número real
    console.log("No pudimos determinar la edad de " + nombre);
} else if (edad < 12) {
    console.log(nombre + ", es niñx");
} else if (edad < 18) {
    console.log(nombre + ", es adolescente");
} else if (edad < 60) {
    console.log(nombre + ", es adulto");
} else {
    // Aquí completamos el caso para adulto mayor
    console.log(nombre + ", es adulto mayor");
}