// Mensaje al hacer clic en el botón del banner
function mostrarMensaje() {
    alert("Gracias por tu interés. Contáctanos para más información.");
}

// Validación del formulario de contacto
document.getElementById("formContacto").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Mensaje enviado correctamente. ¡Te responderemos pronto!");
    this.reset();
});
