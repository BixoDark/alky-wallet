document.addEventListener('DOMContentLoaded', () => {
    let contadorContactos = 3;

    // Referencias a los elementos que YA EXISTEN en tu HTML original
    const inputBuscar = document.getElementById('buscar-contacto');
    const btnBuscar = document.getElementById('button-search');
    const btnTransfer = document.getElementById('button-transfer');
    const formNuevoContacto = document.getElementById('form-nuevo-contacto');
    const modalContacto = document.getElementById('modal-contacto');
    
    // Seleccionamos la lista (ul) original
    const listaContactos = document.querySelector('.list-group');

    // Regla 4.1: Ocultar botón transferir al inicio
    btnTransfer.style.display = 'none';

    // ==========================================
    // REGLA 2: Validar y agregar el nuevo contacto
    // ==========================================
    formNuevoContacto.addEventListener('submit', (event) => {
        event.preventDefault();

        const nombre = document.getElementById('nuevo-nombre').value.trim();
        const cbu = document.getElementById('nuevo-cbu').value.trim();
        const alias = document.getElementById('nuevo-alias').value.trim();
        const banco = document.getElementById('nuevo-banco').value.trim();

        const regexCBU = /^[0-9]{8,22}$/;
        if (!regexCBU.test(cbu)) {
            alert("Error: El número de CBU es inválido. Debe contener solo números (mínimo 8 dígitos).");
            return;
        }

        const radioId = 'radioContacto' + contadorContactos;
        const nuevoLi = document.createElement('li');
        nuevoLi.className = 'list-group-item';
        nuevoLi.innerHTML = `
            <input class="form-check-input me-1 radio-contacto" type="radio" name="contacto-seleccionado" value="${nombre}" id="${radioId}" required>
            <label class="form-check-label w-100" for="${radioId}">
                ${nombre} CBU: ${cbu}, Alias: ${alias}, Banco: ${banco}
            </label>
        `;

        listaContactos.appendChild(nuevoLi);
        contadorContactos++;
        formNuevoContacto.reset();
        modalContacto.close(); // Cierra el modal nativo de tu HTML
    });

    // ==========================================
    // REGLA 3: Búsqueda en la agenda
    // ==========================================
    const realizarBusqueda = () => {
        const termino = inputBuscar.value.toLowerCase();
        const items = listaContactos.querySelectorAll('li');

        items.forEach(item => {
            const texto = item.textContent.toLowerCase();
            if (texto.includes(termino)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    };

    btnBuscar.addEventListener('click', realizarBusqueda);
    inputBuscar.addEventListener('keyup', realizarBusqueda);

    // ==========================================
    // REGLA 4: Mostrar botón "Enviar dinero"
    // ==========================================
    listaContactos.addEventListener('change', (event) => {
        if (event.target.name === 'contacto-seleccionado') {
            btnTransfer.style.display = 'block';
        }
    });

    // ==========================================
    // REGLA 5: Lógica de transferencia CON nucleo.js
    // ==========================================
    btnTransfer.addEventListener('click', () => {
        const seleccionado = document.querySelector('input[name="contacto-seleccionado"]:checked');
        if (!seleccionado) return;

        // Extraer el nombre desde el label original para mostrarlo en el mensaje
        const label = document.querySelector(`label[for="${seleccionado.id}"]`);
        const textoLabel = label.textContent.trim();
        // Cortamos el texto hasta donde dice "CBU" para tener solo el nombre
        const nombreDestinatario = textoLabel.split('CBU')[0].trim();

        const montoIngresado = prompt(`¿Cuánto dinero deseas transferir a ${nombreDestinatario}?`);
        if (!montoIngresado || montoIngresado.trim() === "") return;

        const monto = parseFloat(montoIngresado);
        if (isNaN(monto) || monto <= 0) {
            alert("Monto inválido. Ingresa un valor mayor a 0.");
            return;
        }

        // --- AQUÍ ESTÁ LA CONEXIÓN INTACTA CON TU NUCLEO.JS ---
        if (typeof GestorBilletera !== 'undefined') {
            let saldoActual = GestorBilletera.obtenerSaldo();

            if (monto > saldoActual) {
                alert("Fondos insuficientes. Tu saldo actual es de $" + saldoActual);
                return;
            }

            let nuevoSaldo = saldoActual - monto;
            GestorBilletera.actualizarSaldo(nuevoSaldo);
            GestorBilletera.registrarTransaccion(`Transferencia enviada a ${nombreDestinatario}`, -monto);

            alert(`¡Transferencia Exitosa!\nHas enviado $${monto} a ${nombreDestinatario}.\nTu nuevo saldo es de $${nuevoSaldo}.`);
        } else {
            // Un respaldo por si nucleo.js no carga
            alert(`¡Transferencia Exitosa (Simulada)!\nHas enviado $${monto} a ${nombreDestinatario}.`);
        }

        // Reiniciar la selección
        seleccionado.checked = false;
        btnTransfer.style.display = 'none';
    });
});