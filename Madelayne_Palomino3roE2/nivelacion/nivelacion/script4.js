// Creamos un array vacío para guardar las tareas
let tareas = [];

// Obtenemos el botón y la lista
let boton = document.getElementById("agregar-tarea");
let lista = document.getElementById("lista-tareas");

// Cuando se hace clic en el botón
boton.onclick = function() {
    let tarea = prompt("Escribe una tarea:");
    
    if (tarea) {
        tareas.push(tarea);
        mostrarTareas();
    }
};

// Función para mostrar las tareas en la lista
function mostrarTareas() {
    lista.innerHTML = ""; // Limpiamos la lista

    for (let i = 0; i < tareas.length; i++) {
        let item = document.createElement("li");
        item.textContent = tareas[i];
        lista.appendChild(item);
    }
}
