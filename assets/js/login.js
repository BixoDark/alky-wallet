
const formLoginEl = document.getElementById("formLogin");


function validarCredenciales(email, password) {
  const emailDB = "usuario@gmail.com";
  const passwordDB = "123456"; // se utiliza const para mayor seguridad en la web.

  if (email === emailDB && password === passwordDB) {
    alert("Credenciales correctas, gracias por inciar sesión!");
    location.href = "menu.html";

  }
  else {
    alert("Credenciales incorrectas, vuelva a intentar!");
  }


}

formLoginEl.addEventListener("submit", function (event) {

  event.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  validarCredenciales(email, password);

});