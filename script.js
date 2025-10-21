document.getElementById("form-contato").addEventListener("submit", function(e) {
    e.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const status = document.getElementById("status-envio");
    if (nome === "" || email === "" || mensagem === "") {
        status.textContent = "Por favor, preencha todos os campos.";
        status.style.color = "red";
        return;
    }
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
        status.textContent = "Digite um e-mail válido.";
        status.style.color = "red";
        return;
    }
    status.textContent = "Enviando mensagem...";
    status.style.color = "blue";
    setTimeout(() => {
        status.textContent = "Mensagem enviada com sucesso! 😊";
        status.style.color = "green";
        document.getElementById("form-contato").reset();
    }, 1500);
});