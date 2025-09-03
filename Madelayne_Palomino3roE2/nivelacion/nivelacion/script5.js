// 1. Obtenemos el botón y el párrafo
let boton = document.getElementById("realizar-suma");
let resultado = document.getElementById("resultado-suma");

// 2. Al hacer clic en el botón
boton.onclick = function() {
    // a. Pedimos los dos números
    let num1 = prompt("Escribe el primer número:");
    let num2 = prompt("Escribe el segundo número:");

    // b. Convertimos los textos a números
    let numero1 = parseInt(num1);
    let numero2 = parseInt(num2);

    // c. Sumamos los números
    let suma = numero1 + numero2;

    // d. Mostramos el resultado
    resultado.textContent = "La suma es: " + suma;
};
