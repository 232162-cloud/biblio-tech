// lector.js — módulo de identificación del lector
// Responsable: colaborador "Test"
// Valida el DNI del lector antes de habilitar el registro de un préstamo.

function validarLector(dni) {
  const lector = DB_LECTORES.find((l) => l.dni === dni.trim());
  if (!lector) return { ok: false, mensaje: "DNI no encontrado en el padrón de lectores." };
  if (!lector.activo) return { ok: false, mensaje: "El lector se encuentra inactivo." };
  return { ok: true, lector };
}

function initValidacionLector() {
  const btn = document.getElementById("btnValidarLector");
  const input = document.getElementById("dniLector");
  const resultado = document.getElementById("resultadoLector");
  if (!btn || !input || !resultado) return;

  btn.addEventListener("click", () => {
    const { ok, lector, mensaje } = validarLector(input.value);
    if (!ok) {
      resultado.innerHTML = `<span class="status-chip warn">✕ ${mensaje}</span>`;
      window.__lectorValidado = null;
    } else {
      resultado.innerHTML = `<span class="status-chip ok">✓ ${lector.nombre} (Activo)</span>`;
      window.__lectorValidado = lector;
    }
    document.dispatchEvent(new CustomEvent("lector-validado"));
  });
}

document.addEventListener("DOMContentLoaded", initValidacionLector);
