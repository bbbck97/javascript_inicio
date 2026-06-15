// EJERCICIO 1: MESES DEL AÑO
const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre"
];

//Aquí pedimos el número al usuario 
const mesSeleccionado = prompt("¿En qué mes naciste?, pon un numero del 1 al 12");
const mesSeleccionadoNumber = Number(mesSeleccionado); // Convertimos el valor ingresado a un número para poder compararlo con los índices del arreglo.

//Validación inicial
if (!Number(mesSeleccionado) || mesSeleccionado <= 0 || mesSeleccionado > 12) {
    console.log("Por favor, ingresa un número válido"); // Si el usuario ingresa algo que no es un número, se muestra un mensaje de error/
} else { // Si el usuario ingresa un número válido, se muestra el mes correspondiente.
    console.log("el mesSeleccionado es: " + meses[mesSeleccionadoNumber - 1]); // Restamos 1 al número ingresado para obtener el índice correcto del arreglo, ya que los índices comienzan en 0.
}

// EJERCICIO 2: ESTACIONES DEL AÑO
const mesEstacion = prompt("Ingresa el número del mes para saber a qué estación del año corresponde (1-12)");
const mesNumber = Number(mesEstacion);

if (mesNumber >= 1 && mesNumber <= 12) {

    // Aquí dividimos las estaciones del año en función de los meses correspondientes.
    if (mesNumber === 12 || mesNumber === 1 || mesNumber === 2) {
        console.log("La estación del año es: Invierno");
    } else if (mesNumber >= 3 && mesNumber <= 5) {
        console.log("La estación del año es: Primavera");
    } else if (mesNumber >= 6 && mesNumber <= 8) {
        console.log("La estación del año es: Verano");
    } else if (mesNumber >= 9 && mesNumber <= 11) {
        console.log("La estación del año es: Otoño");
    }
} else {
    console.log("Por favor, ingresa un número válido entre 1 y 12"); // Si el usuario ingresa un número fuera del rango, se muestra un mensaje de error.
}

// 🌸 ---MIS APUNTES DE CLASE--- 🌸
//1.Los arrays empiezan a contar desde el 0, por eso restamos 1 al número ingresado para obtener el índice correcto del arreglo.
//2. El 'if' sirve para tomar decisiones en el código, si pasa esto, haz aquello.
//3. El 'else' se ejecuta cuando la condición del 'if' no se cumple, es decir, si no pasa esto, haz aquello.
//4. El 'else if' se ejecuta si la condicion anterior fue falsa, pero esta nueva condición es verdadera.
//5. El 'prompt' es una función que muestra un cuadro de diálogo que solicita al usuario que ingrese un valor, y devuelve el valor ingresado como una cadena de texto.
//6. El 'Number()' es una función que convierte un valor a un número, si el valor no se puede convertir, devuelve NaN (Not a Number).
