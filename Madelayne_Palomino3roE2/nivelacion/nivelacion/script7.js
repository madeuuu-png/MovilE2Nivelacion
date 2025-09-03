
// Ejercicio 7: Tareas Pendientes Urgentes
const listaDeTareas = [
    { id: 1, descripcion: "Comprar víveres", completada: false, urgente: true },
    { id: 2, descripcion: "Responder correos", completada: true, urgente: false },
    { id: 3, descripcion: "Terminar informe", completada: false, urgente: true },
    { id: 4, descripcion: "Llamar al banco", completada: false, urgente: false },
    { id: 5, descripcion: "Planificar reunión", completada: true, urgente: true },
    { id: 6, descripcion: "Pagar facturas", completada: false, urgente: true }
];

// Pasos para resolver el ejercicio:
// 1. Obtén el botón con id "mostrar-tareas-urgentes" y la lista (ul) con id "lista-tareas-urgentes".
// 2. Agrega un "escuchador de eventos" (event listener) al botón.
// 3. Dentro de la función del evento (al hacer clic en el botón):
//    a. Usa el método `filter` en el array `listaDeTareas`. La condición para el filtro
//       debe ser que la tarea NO esté completada (`completada` sea `false`) Y sea `urgente` (`urgente` sea `true`).
//    b. Limpia el contenido actual de la lista `ul` en el HTML.
//    c. Recorre el nuevo array de tareas filtradas.
//    d. Por cada tarea filtrada, crea un nuevo elemento `<li>`, asigna su `descripcion` como texto
//       y agrégalo a la lista `ul` en el HTML.
//    e. Opcional: Imprime el array de tareas filtradas en la consola para verificar.

// Tu código aquí:

// 1. Obtener el botón y la lista
const botonMostrar = document.getElementById("mostrar-tareas-urgentes");
const listaHTML = document.getElementById("lista-tareas-urgentes");

// 2. Agregar el event listener al botón
botonMostrar.addEventListener("click", () => {
    // 3a. Filtrar tareas pendientes y urgentes
    const tareasFiltradas = listaDeTareas.filter(tarea => !tarea.completada && tarea.urgente);

    // 3b. Limpiar la lista antes de mostrar nuevas tareas
    listaHTML.innerHTML = "";

    // 3c y 3d. Recorrer tareas filtradas y agregarlas al DOM
    tareasFiltradas.forEach(tarea => {
        const li = document.createElement("li");
        li.textContent = tarea.descripcion;
        listaHTML.appendChild(li);
    });

    // 3e. Mostrar en consola para verificar
    console.log("Tareas urgentes y pendientes:", tareasFiltradas);
});
