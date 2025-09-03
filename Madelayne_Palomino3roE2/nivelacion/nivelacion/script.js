// Ejercicio 1: Saludo Personalizado
// 1. Pide al usuario su nombre usando prompt().
// 2. Muestra un saludo en un alert().
// 3. Cambia el texto del párrafo con id "saludo-personalizado" para que muestre el saludo.

// Tu código aquí:
let nombre = prompt("Caul es tu nombre??");

alert ("tu nombre ess " + nombre);
const parrafoSaludo = document.getElementById("saludo-personalizado");
 parrafoSaludo.textContent = "holaa "+nombre;

// Ejemplo de cómo obtener el elemento:
// const parrafoSaludo = document.getElementById("saludo-personalizado");
// parrafoSaludo.textContent = "Nuevo saludo";


