const saldoTotalEl = document.getElementById("saldo-cuenta");
let saldoGuardado = localStorage.getItem("saldo");
saldoTotalEl.textContent = saldoGuardado;

//crea un saldo definido al iniciar sesion.
if (localStorage.getItem("saldo") === null) {
    localStorage.setItem("saldo", 10000);
}
