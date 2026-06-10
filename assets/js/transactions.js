document.addEventListener('DOMContentLoaded', () => {
    const listaTransacciones = document.querySelector('.list-group');

    if (listaTransacciones) {
        let historial = GestorBilletera.obtenerHistorial();
        
        listaTransacciones.innerHTML = '';

        historial.slice().reverse().forEach(transaccion => {
            const li = document.createElement('li');
            const esIngreso = transaccion.monto > 0;
            
            li.className = `list-group-item d-flex justify-content-between align-items-center ${esIngreso ? 'list-group-item-success' : 'list-group-item-danger'}`;
            
            const signo = esIngreso ? '+' : '-';
            const montoAbsoluto = Math.abs(transaccion.monto).toFixed(2);
            
            li.innerHTML = `${transaccion.descripcion} <span>${signo}$${montoAbsoluto}</span>`;
            listaTransacciones.appendChild(li);
        });
    }
});