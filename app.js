const boton = document.getElementById("btnMensaje");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
  mensaje.textContent = `JavaScript activo: ${new Date().toLocaleString("es-CO")}`;
});
