// auth.js — módulo de inicio de sesión
// Responsable: colaborador "Main"
// Permite inicializar sesión tanto para administrador como colaborador.

function iniciarSesion(usuarioInput, claveInput) {
  const usuario = DB_USUARIOS.find(
    (u) => u.usuario === usuarioInput && u.clave === claveInput
  );
  return usuario || null;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const errorText = document.getElementById("loginError");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = document.getElementById("usuario").value.trim();
    const clave = document.getElementById("clave").value.trim();

    const sesion = iniciarSesion(usuario, clave);
    if (!sesion) {
      errorText.textContent = "Usuario o contraseña incorrectos.";
      errorText.classList.add("show");
      return;
    }

    errorText.classList.remove("show");
    sessionStorage.setItem("bt_sesion", JSON.stringify(sesion));
    window.location.href = "prestamos.html";
  });
});
