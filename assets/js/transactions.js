$(document).ready(function () {
    // Seleccionamos la lista EXACTAMENTE como lo hacías en tu código original
    const listaTransacciones = $('.list-group');

    // Función solicitada: Devuelve el tipo legible (aunque se usa más de forma interna aquí)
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

    // Función solicitada: Mostrar dinámicamente según el filtro
    function mostrarUltimosMovimientos(filtro) {
        if (listaTransacciones.length > 0) {
            
            // 1. Obtener la lista real (Igual a tu código antiguo)
            let historial = GestorBilletera.obtenerHistorial();
            
            listaTransacciones.empty(); // Vaciar la lista estática del HTML

            // 2. Filtrar los movimientos
            let movimientosFiltrados = historial.filter(transaccion => {
                if (filtro === 'todas') return true;
                
                // Como nucleo.js guarda solo "descripcion" y "monto", inferimos el tipo
                let desc = (transaccion.descripcion || '').toLowerCase();
                let tipoDetectado = '';
                
                if (transaccion.monto > 0) {
                    tipoDetectado = desc.includes('transferencia') ? 'transferencia_recibida' : 'deposito';
                } else {
                    tipoDetectado = desc.includes('compra') ? 'compra' : 'transferencia_enviada';
                }

                return tipoDetectado === filtro;
            });

            // 3. Pintar en el HTML (IGUAL a tu código antiguo)
            movimientosFiltrados.slice().reverse().forEach(transaccion => {
                const esIngreso = transaccion.monto > 0;
                const claseColor = esIngreso ? 'list-group-item-success' : 'list-group-item-danger';
                const signo = esIngreso ? '+' : '-';
                const montoAbsoluto = Math.abs(transaccion.monto).toFixed(2);
                
                // Construcción exacta de tu <li> original
                const $li = $('<li>', {
                    class: `list-group-item d-flex justify-content-between align-items-center ${claseColor}`
                }).html(`${transaccion.descripcion} <span>${signo}$${montoAbsoluto}</span>`);
                
                listaTransacciones.append($li);
            });
        }
    }

    // Evento de jQuery para detectar cuando cambias el filtro en el select
    $('#filtro-tipo').on('change', function () {
        const tipoSeleccionado = $(this).val();
        mostrarUltimosMovimientos(tipoSeleccionado);
    });

    // Cargar todas las transacciones apenas se abre la página
    mostrarUltimosMovimientos('todas');
});