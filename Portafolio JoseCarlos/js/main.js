document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".filtro-btn");
  const tarjetas = document.querySelectorAll(".actividad-item");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      // Quita el estado activo de todos los botones
      botones.forEach((b) => {
        b.classList.remove("btn-dark", "active");
        b.classList.add("btn-outline-dark");
      });

      // Marca como activo el botón presionado
      boton.classList.remove("btn-outline-dark");
      boton.classList.add("btn-dark", "active");

      const unidadSeleccionada = boton.getAttribute("data-unidad");

      // Muestra u oculta las tarjetas según su atributo data-unidad
      tarjetas.forEach((tarjeta) => {
        if (unidadSeleccionada === "todas" || tarjeta.getAttribute("data-unidad") === unidadSeleccionada) {
          tarjeta.style.display = "block";
        } else {
          tarjeta.style.display = "none";
        }
      });
    });
  });
});