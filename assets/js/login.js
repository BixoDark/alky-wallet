$(document).ready(function () {

  function mostrarAlerta(mensaje, tipo) {
    const alertaHTML = `
      <div class="alert alert-${tipo} alert-dismissible fade show shadow-sm" role="alert">
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    $('#alertContainer').html(alertaHTML);
  }

  function validarCredenciales(email, password) {
    const emailDB = "usuario@gmail.com";
    const passwordDB = "123456"; 

    if (email === emailDB && password === passwordDB) {
      mostrarAlerta("Credenciales correctas, gracias por iniciar sesión!", "success");
      
      setTimeout(function() {
        // RUTA ORIGINAL para no romper tu proyecto
        window.location.href = "menu.html";
      }, 1500);

    } else {
      mostrarAlerta("Credenciales incorrectas, vuelva a intentar!", "danger");
      $('#password').val('');
      $('#password').focus();
    }
  }

  // Usamos el ID original que tienes en tu HTML
  $('#formLogin').submit(function (event) {
    event.preventDefault();

    let email = $('#email').val();
    let password = $('#password').val();

    validarCredenciales(email, password);
  });

});