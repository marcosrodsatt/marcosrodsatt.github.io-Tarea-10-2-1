document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("inputText");
    const button = document.getElementById("buttonText");
    const messageDiv = document.getElementById("message");

    button.addEventListener("click", () => {
    const texto = input.value.trim();

    if (texto) {
        localStorage.setItem("user", texto);
        messageDiv.textContent = "¡Dato guardado exitosamente!";
        messageDiv.style.color = "green"; // Opcional: para que se vea mejor
    } else {
        messageDiv.textContent = "Por favor, ingresa un valor antes de guardar.";
        messageDiv.style.color = "red"; // Opcional: para que se vea mejor
    }
    });
});