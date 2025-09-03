// Ejercicio 3: Cambiador de Fondo
// 1. Obtén el elemento <body> del documento.
// 2. Obtén cada uno de los botones por su ID.
// 3. Añade un event listener a cada botón que, al hacer clic, cambie
//    el color de fondo del <body> al color correspondiente.

// Tu código aquí:
const btnRojo = document.getElementById("btn-rojo");
const btnVerde = document.getElementById("btn-verde");
const btnAzul = document.getElementById("btn-azul");
btnRojo.addEventListener('click', () => {
    document.body.style.backgroundColor = "red";
});

btnVerde.addEventListener('click', () => {
   document.body.style.backgroundColor = "green";
});

btnAzul.addEventListener('click', () => {
    document.body.style.backgroundColor = "blue";
});

// Ejemplo de cómo obtener el body y cambiar su estilo:
// const cuerpo = document.body;
// cuerpo.style.backgroundColor = "lightgray";