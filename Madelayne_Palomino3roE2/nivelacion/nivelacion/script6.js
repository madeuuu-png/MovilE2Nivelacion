const usuariosData = [
    { id: 1, nombre: "Juan", apellido: "Pérez" },
    { id: 2, nombre: "María", apellido: "Gómez" },
    { id: 3, nombre: "Carlos", apellido: "Ruiz" },
    { id: 4, nombre: "Laura", apellido: "Díaz" }
];

// 1. Obtenemos el botón y la lista
let boton = document.getElementById("generar-nombres");
let lista = document.getElementById("lista-nombres");

// 2. Agregamos el evento al botón
boton.onclick = function() {
    // 3a. Creamos un nuevo array con los nombres completos
    let nombresCompletos = usuariosData.map(function(usuario) {
        return usuario.nombre + " " + usuario.apellido;
    });

    // 3b. Limpiamos la lista para evitar duplicados
    lista.innerHTML = "";

    // 3c y 3d. Recorremos los nombres y los mostramos
    for (let i = 0; i < nombresCompletos.length; i++) {
        let item = document.createElement("li");
        item.textContent = nombresCompletos[i];
        lista.appendChild(item);
    }

    // 3e. Mostramos en consola (opcional)
    console.log(nombresCompletos);
};
