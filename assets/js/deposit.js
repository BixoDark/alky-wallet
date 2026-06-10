$(document).ready(function () {

    let saldoInicial = GestorBilletera.obtenerSaldo();
    $('#saldo-actual').text(`Saldo actual disponible: $${saldoInicial}`);

    function mostrarAlerta(mensaje, tipo) {
        const alertaHTML = `
            <div class="alert alert-${tipo} alert-dismissible fade show shadow-sm" role="alert">
                ${mensaje}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        $('#alert-container').html(alertaHTML);
    }

    $('#formDeposit').submit(function (event) {
        event.preventDefault(); // Evita que la página se recargue

        const valorTotal = parseFloat($('#monto').val());

        if (isNaN(valorTotal) || valorTotal < 500) {
            mostrarAlerta("Por favor, ingresa un monto válido (mínimo $500).", "danger");
            $('#leyenda-deposito').hide(); // Ocultamos la leyenda si hubo error
            return;
        }
        
        let saldoActual = GestorBilletera.obtenerSaldo();
        saldoActual += valorTotal;

        GestorBilletera.actualizarSaldo(saldoActual);
        GestorBilletera.registrarTransaccion("Depósito realizado", valorTotal);

        $('#saldo-actual').text(`Saldo actual disponible: $${saldoActual}`);

        $('#leyenda-deposito')
            .text(`Se han depositado correctamente: $${valorTotal}`)
            .fadeIn(); // Lo mostramos con una transición suave

        mostrarAlerta("¡Depósito exitoso! Tu dinero ya está en tu cuenta.", "success");
        
        $('#monto').val("");
        $('#abonar').prop('disabled', true);

        setTimeout(function() {
            window.location.href = "menu.html";
        }, 2000);
    });
});