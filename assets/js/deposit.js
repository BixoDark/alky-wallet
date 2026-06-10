function depositarSaldo(monto) {
    const valorTotal = parseFloat(monto.value);

    if (isNaN(valorTotal) || valorTotal < 0) {
        return;
    }

    let saldoActual = parseFloat(localStorage.getItem("saldo")) || 0;

    saldoActual += valorTotal;

    localStorage.setItem("saldo", saldoActual);
}

const montoAbonado = document.getElementById("monto");
const botonAbonar = document.getElementById("abonar");

botonAbonar.addEventListener("click", function () {
    depositarSaldo(montoAbonado);
});