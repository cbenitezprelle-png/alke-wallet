let saldo = 100000;

function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "1234") {
        window.location.href = "menu.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}

function depositar() {
    let monto = parseInt(document.getElementById("monto").value);
    saldo += monto;
    alert("Depósito realizado. Nuevo saldo: $" + saldo);
}

function enviar() {
    let monto = parseInt(document.getElementById("montoEnvio").value);

    if (monto <= saldo) {
        saldo -= monto;
        alert("Envío realizado. Nuevo saldo: $" + saldo);
    } else {
        alert("Saldo insuficiente");
    }
}
