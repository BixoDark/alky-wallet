$(document).ready(function () {
    const listaTransacciones = $('.list-group');

    function getTipoTransaccion(tipo) {
        const tiposLegibles = {
            'compra': 'Compra',
            'deposito': 'Depósito',
            'transferencia_recibida': 'Transferencia recibida',
            'transferencia_enviada': 'Transferencia enviada',
            'todas': 'Todas'
        };
        return tiposLegibles[tipo] || tipo;
    }

    function mostrarUltimosMovimientos(filtro) {
        if (listaTransacciones.length > 0) {
            
            let historial = GestorBilletera.obtenerHistorial();
            
            listaTransacciones.empty();

            let movimientosFiltrados = historial.filter(transaccion => {
                if (filtro === 'todas') return true;
                
                let desc = (transaccion.descripcion || '').toLowerCase();
                let tipoDetectado = '';
                
                if (transaccion.monto > 0) {
                    tipoDetectado = desc.includes('transferencia') ? 'transferencia_recibida' : 'deposito';
                } else {
                    tipoDetectado = desc.includes('compra') ? 'compra' : 'transferencia_enviada';
                }

                return tipoDetectado === filtro;
            });

            movimientosFiltrados.slice().reverse().forEach(transaccion => {
                const esIngreso = transaccion.monto > 0;
                const claseColor = esIngreso ? 'list-group-item-success' : 'list-group-item-danger';
                const signo = esIngreso ? '+' : '-';
                const montoAbsoluto = Math.abs(transaccion.monto).toFixed(2);
                
                const $li = $('<li>', {
                    class: `list-group-item d-flex justify-content-between align-items-center ${claseColor}`
                }).html(`${transaccion.descripcion} <span>${signo}$${montoAbsoluto}</span>`);
                
                listaTransacciones.append($li);
            });
        }
    }

    $('#filtro-tipo').on('change', function () {
        const tipoSeleccionado = $(this).val();
        mostrarUltimosMovimientos(tipoSeleccionado);
    });
    mostrarUltimosMovimientos('todas');
});