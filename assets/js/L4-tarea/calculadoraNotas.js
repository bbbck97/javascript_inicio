// ✅ TAREA Lección 4, EJERCICIO PRÁCTICO.
// ---- CALCULADORA, indica si un alumno está aprobado o no, 
// mostrando el resultado en la web, usando document.write ----

const notasAlumno = [6.5, 3.4, 7, 5.1, 1]
const notasAlumno2 = [3.3, 4.0, 5.1, 6, 1]

// para calcular las notas de un alumno
// debemos sumar todas sus notas
// luego, dividirlas por la cantidad de notas
// con el fin de sacar un promedio

function calcularPromedio(notas) {
    let suma = 0

    for (let i = 0; i < notas.length; i++) {
        suma = suma + notas[i]
    }

    const promedio = suma / notas.length

    return promedio
}

function evaluarEstado(promedio) {
    if (promedio >= 4) {
        return "Aprobadooo!!"
    } else {
        return "Reprobadoooo!! :D"
    }
}

function evaluarAlumno(notas) {
    const promedio = calcularPromedio(notas)
    const evaluacion = evaluarEstado(promedio)
    
    // Mostramos el resultado en la web como pidió la tarea
    document.write("<p>El alumno tiene nota: " + promedio.toFixed(1) + " y su estado es: " + evaluacion + "</p>")
}

evaluarAlumno(notasAlumno)
evaluarAlumno(notasAlumno2)