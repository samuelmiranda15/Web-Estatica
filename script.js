document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const motivo = document.getElementById('motivo').value.trim();
    const correo = document.getElementById('correo').value.trim();

    if (nombre === "" || motivo === "" || correo === "") {
        alert("Por favor llena todos los campos.");
        return;
    }

    const formatoCorreo = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
    if (!formatoCorreo.test(correo)) {
        alert("Por favor ingresa un correo válido.");
        return;
    }

    document.getElementById('mensajeExito').classList.remove('oculto');
});
