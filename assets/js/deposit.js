document.addEventListener('DOMContentLoaded', () => {
    const formDeposit = document.getElementById("formDeposit");
    const montoAbonado = document.getElementById("monto");

    if (formDeposit) {
        formDeposit.addEventListener("submit", function (event) {
            event.preventDefault(); // Evita que la página se recargue

            const valorTotal = parseFloat(montoAbonado.value);

            if (isNaN(valorTotal) || valorTotal < 500) {
                alert("Por favor, ingresa un monto válido (mínimo $500).");
                return;
            }
            
            let saldoActual = GestorBilletera.obtenerSaldo();
            saldoActual += valorTotal;

            GestorBilletera.actualizarSaldo(saldoActual);
            GestorBilletera.registrarTransaccion("Depósito realizado", valorTotal);

            alert(`¡Depósito exitoso!\nHas ingresado $${valorTotal}.\nTu nuevo saldo es: $${saldoActual}`);
            montoAbonado.value = ""; // Limpiamos el input
        });
    }
});