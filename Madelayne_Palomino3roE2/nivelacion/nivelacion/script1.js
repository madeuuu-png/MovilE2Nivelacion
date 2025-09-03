// Ejercicio 2: Contador Simple
// 1. Declara una variable para el contador, inicialízala en 0.
// 2. Obtén el elemento 'span' con id "contador" y el botón con id "boton-incrementar".
// 3. Añade un "escuchador de eventos" (event listener) al botón para que,
//    cada vez que se haga clic, incremente el contador y actualice el texto del 'span'.

// Tu código aquí:
let contador=0;

const spanContador = document.getElementById("contador");

const botonIncrementar = document.getElementById("boton-incrementar");
botonIncrementar.addEventListener('click', () => {
contador ++;
spanContador.textContent = contador;
 });

// Ejemplo de cómo añadir un event listener:
// const miBoton = document.getElementById("mi-boton");
// miBoton.addEventListener('click', () => {
//     // Lógica para cuando se hace clic
// });
