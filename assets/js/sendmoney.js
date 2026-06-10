document.addEventListener('DOMContentLoaded', () => {
    const formNuevoContacto = document.getElementById('form-nuevo-contacto');
    const btnTransferir = document.getElementById('button-transfer');
    const listaContactos = document.querySelector('.list-group');
    let contadorContactos = 3; 

    // Lógica para agregar contacto (solo visual)
    if (formNuevoContacto) {
        formNuevoContacto.addEventListener('submit', function() {
            const nombre = document.getElementById('nuevo-nombre').value;
            const cbu = document.getElementById('nuevo-cbu').value;
            const alias = document.getElementById('nuevo-alias').value;
            const banco = document.getElementById('nuevo-banco').value;

            const li = document.createElement('li');
            li.className = 'list-group-item';
            const radioId = 'radioContacto' + contadorContactos;
            
            li.innerHTML = `
                <input class="form-check-input me-1" type="radio" name="contacto-seleccionado" value="${contadorContactos}" id="${radioId}" required>
                <label class="form-check-label" for="${radioId}">
                    ${nombre} CBU: ${cbu}, Alias: ${alias}, Banco: ${banco}
                </label>
            `;

            listaContactos.appendChild(li);
            contadorContactos++;
            formNuevoContacto.reset();
        });
    }

    if (btnTransferir) {
        btnTransferir.addEventListener('click', () => {
            const contactoSeleccionado = document.querySelector('input[name="contacto-seleccionado"]:checked');

            if (!contactoSeleccionado) {
                alert("Por favor, selecciona un contacto de la lista para enviar dinero.");
                return;
            }

            const montoIngresado = prompt("¿Cuánto dinero deseas transferir?");
            if (montoIngresado === null || montoIngresado.trim() === "") return;

            const monto = parseFloat(montoIngresado);

            if (isNaN(monto) || monto <= 0) {
                alert("Monto inválido. Ingresa un valor mayor a 0.");
                return;
            }

            let saldoActual = GestorBilletera.obtenerSaldo();

            if (monto > saldoActual) {
                alert("Fondos insuficientes. Tu saldo actual es de $" + saldoActual);
                return;
            }

            let nuevoSaldo = saldoActual - monto;
            
            GestorBilletera.actualizarSaldo(nuevoSaldo);
            GestorBilletera.registrarTransaccion("Transferencia enviada", -monto);

            alert(`¡Transferencia exitosa!\nHas enviado $${monto}.\nTu nuevo saldo es de $${nuevoSaldo}.`);
        });
    }
});