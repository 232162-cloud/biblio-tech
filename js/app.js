// app.js — integración de préstamos y devoluciones
// Responsable: Master (integra el trabajo de Main y Test)

document.addEventListener("DOMContentLoaded", () => {
  guardarSesionEnTopbar();
  initBusquedaLibro();
  initEmitirPrestamo();
  initDevoluciones();
});

function guardarSesionEnTopbar() {
  const el = document.getElementById("sesionActiva");
  if (!el) return;
  const sesion = JSON.parse(sessionStorage.getItem("bt_sesion") || "null");
  el.textContent = sesion ? `${sesion.nombre} · ${sesion.rol}` : "invitado";
}

function initBusquedaLibro() {
  const btn = document.getElementById("btnBuscarLibro");
  const input = document.getElementById("isbnLibro");
  const resultado = document.getElementById("resultadoLibro");
  if (!btn || !input || !resultado) return;

  btn.addEventListener("click", () => {
    const libro = DB_LIBROS.find((l) => l.isbn === input.value.trim());
    if (!libro) {
      resultado.innerHTML = `<span class="status-chip warn">✕ ISBN no encontrado</span>`;
      window.__libroValidado = null;
    } else {
      resultado.innerHTML = `<span class="status-chip ok">✓ ${libro.titulo}</span>`;
      window.__libroValidado = libro;
    }
    actualizarBotonEmitir();
  });

  document.addEventListener("lector-validado", actualizarBotonEmitir);
}

function actualizarBotonEmitir() {
  const btn = document.getElementById("btnEmitirPrestamo");
  if (!btn) return;
  btn.disabled = !(window.__lectorValidado && window.__libroValidado);
}

function initEmitirPrestamo() {
  const btn = document.getElementById("btnEmitirPrestamo");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const plazoDias = document.querySelector('input[name="plazo"]:checked').value;
    const inicio = new Date("2026-07-01");
    const venc = new Date(inicio);
    venc.setDate(venc.getDate() + Number(plazoDias));

    DB_PRESTAMOS.push({
      isbn: window.__libroValidado.isbn,
      titulo: window.__libroValidado.titulo,
      dniLector: window.__lectorValidado.dni,
      lector: window.__lectorValidado.nombre,
      fechaPrestamo: inicio.toISOString().slice(0, 10),
      fechaVencimiento: venc.toISOString().slice(0, 10),
      devuelto: false
    });

    alert(`Préstamo emitido a ${window.__lectorValidado.nombre} — vence ${venc.toISOString().slice(0, 10)}`);
    window.location.reload();
  });
}

function initDevoluciones() {
  const btn = document.getElementById("btnProcesarDevolucion");
  const input = document.getElementById("codigoDevolucion");
  const tablaBody = document.querySelector("#tablaDevolucion tbody");
  const alertaBox = document.getElementById("alertaMora");
  const btnRegistrar = document.getElementById("btnRegistrarIngreso");
  if (!btn || !input || !tablaBody) return;

  btn.addEventListener("click", () => {
    const prestamo = DB_PRESTAMOS.find((p) => p.isbn === input.value.trim() && !p.devuelto);
    tablaBody.innerHTML = "";
    alertaBox.classList.add("hidden");
    btnRegistrar.disabled = true;

    if (!prestamo) {
      alertaBox.textContent = "⚠ No se encontró un préstamo activo con ese código.";
      alertaBox.classList.remove("hidden");
      return;
    }

    const retraso = diasDeRetraso(prestamo.fechaVencimiento);
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${prestamo.titulo}</td>
      <td>${prestamo.lector}</td>
      <td>${prestamo.fechaVencimiento}</td>
      <td>${retraso} días</td>
    `;
    tablaBody.appendChild(fila);

    if (retraso > 0) {
      const mora = (retraso * APP_CONFIG.moraPorDia).toFixed(2);
      alertaBox.textContent = `⚠ ALERTA: Se detectó retraso. Mora total: S/. ${mora}`;
      alertaBox.classList.remove("hidden");
    }

    btnRegistrar.disabled = false;
    window.__prestamoEnDevolucion = prestamo;
  });

  btnRegistrar.addEventListener("click", () => {
    if (!window.__prestamoEnDevolucion) return;
    window.__prestamoEnDevolucion.devuelto = true;
    alert("Ingreso a almacén registrado correctamente.");
    window.location.reload();
  });
}
