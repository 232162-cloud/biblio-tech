// data.js — "base de datos" simulada del sistema

const DB_USUARIOS = [
  { usuario: "jlloclli@unamba.edu.pe", clave: "1234", rol: "administrador", nombre: "Julio Cesar Lloclli" },
  { usuario: "colaborador@unamba.edu.pe", clave: "1234", rol: "colaborador", nombre: "Colaborador Biblioteca" }
];

const DB_LECTORES = [
  { dni: "72459182", nombre: "Julio Cesar Lloclli", activo: true },
  { dni: "70012345", nombre: "Ana Maria Quispe", activo: true },
  { dni: "68899011", nombre: "Pedro Ramos Vega", activo: false }
];

const DB_LIBROS = [
  { isbn: "978-3-16-148410-0", titulo: "Introducción a la Visión Computacional", disponible: true }
];

const DB_PRESTAMOS = [
  {
    isbn: "978-3-16-148410-0",
    titulo: "Introducción a la Visión Computacional",
    dniLector: "72459182",
    lector: "Julio Cesar Lloclli",
    fechaPrestamo: "2026-06-11",
    fechaVencimiento: "2026-06-25",
    devuelto: false
  }
];

function hoy() {
  return new Date("2026-07-01"); // fecha de referencia usada por el sistema
}

function diasDeRetraso(fechaVencimientoStr) {
  const venc = new Date(fechaVencimientoStr);
  const dif = Math.floor((hoy() - venc) / (1000 * 60 * 60 * 24));
  return dif > 0 ? dif : 0;
}
