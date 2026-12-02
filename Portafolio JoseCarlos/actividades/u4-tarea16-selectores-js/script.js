// 1. getElementById: Modificar el título principal
const titulo = document.getElementById("tituloPrincipal");
titulo.innerText = "TiendaProDeJose : ¡Nuevos Productos!";

// 2. getElementsByClassName: Modificar elementos con la clase "destacado"
const productosDestacados = document.getElementsByClassName("destacado");
for (let i = 0; i < productosDestacados.length; i++) {
    productosDestacados[i].style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
}

// 3. getElementsByTagName: Cambiar el estilo de todas las listas (li)
const listaItems = document.getElementsByTagName("li");
for (let i = 0; i < listaItems.length; i++) {
    listaItems[i].style.color = "#2980b9";
}

// 4. getElementsByName: Obtener valores de checkboxes por su nombre
const boton = document.getElementById("btnProcesar");
boton.addEventListener("click", function() {
    const checkboxes = document.getElementsByName("interes");
    let seleccionados = [];

    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            seleccionados.push(checkboxes[i].value);
        }
    }

    const resultadoP = document.getElementById("resultado");
    if (seleccionados.length > 0) {
        resultadoP.innerText = "Intereses seleccionados: " + seleccionados.join(", ");
    } else {
        resultadoP.innerText = "Por favor, selecciona al menos una opción.";
    }
});