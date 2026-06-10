// ==========================================
// CONTROLADOR CENTRAL: nucleo.js
// Único archivo que interactúa con localStorage
// ==========================================

window.GestorBilletera = {
    inicializar: function() {
        if (localStorage.getItem("saldo") === null) {
            localStorage.setItem("saldo", 10000);
        }
        if (localStorage.getItem("historialTransacciones") === null) {
            const inicial = [{ descripcion: "Saldo inicial de apertura", monto: 10000 }];
            localStorage.setItem("historialTransacciones", JSON.stringify(inicial));
        }
    },
    obtenerSaldo: function() {
        return parseFloat(localStorage.getItem("saldo")) || 0;
    },
    actualizarSaldo: function(nuevoSaldo) {
        localStorage.setItem("saldo", nuevoSaldo);
    },
    obtenerHistorial: function() {
        return JSON.parse(localStorage.getItem("historialTransacciones")) || [];
    },
    registrarTransaccion: function(descripcion, monto) {
        let historial = this.obtenerHistorial();
        historial.push({ descripcion: descripcion, monto: monto });
        localStorage.setItem("historialTransacciones", JSON.stringify(historial));
    }
};

document.addEventListener('DOMContentLoaded', () => {
    GestorBilletera.inicializar();

    const saldoTotalEl = document.getElementById("saldo-cuenta");
    if (saldoTotalEl) {
        saldoTotalEl.textContent = GestorBilletera.obtenerSaldo();
    }
});