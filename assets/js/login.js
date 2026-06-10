$(document).ready(function () {

  // Función para inyectar alertas de Bootstrap en el DOM
  function mostrarAlerta(mensaje, tipo) {
    const alertaHTML = `
      <div class="alert alert-${tipo} alert-dismissible fade show shadow-sm" role="alert">
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    // Reemplaza cualquier alerta anterior por la nueva
    $('#alertContainer').html(alertaHTML);
  }

  function validarCredenciales(email, password) {
    const emailDB = "usuario@gmail.com";
    const passwordDB = "123456";

    if (email === emailDB && password === passwordDB) {
      mostrarAlerta("Credenciales correctas, gracias por iniciar sesión!", "success");

      setTimeout(function () {
        window.location.href = "menu.html";
      }, 1500);

    } else {
      mostrarAlerta("Credenciales incorrectas, vuelva a intentar!", "danger");

      $('#password').val('');
      $('#password').focus();
    }
  }

  // Uso de jQuery para manejar el envío del formulario
  $('#loginForm').submit(function (event) {
    event.preventDefault();

    // Uso de selectores de jQuery para obtener valores
    let email = $('#email').val();
    let password = $('#password').val();

    validarCredenciales(email, password);
  });

});