// Formatear fecha con función flecha
export const formatearFechaFlecha = (fecha) => {
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];

  const dia = fecha.getDate();
  const mes = meses[fecha.getMonth()];
  const anio = fecha.getFullYear();

  return `${dia} de ${mes} de ${anio}`;
};

// Función flecha: obtener año actual
export const anioActual = () => new Date().getFullYear();

// Función tradicional: convertir texto a mayúsculas
export function convertirMayus(texto) {
  return texto.toUpperCase();
}

// Función flecha: generar ID aleatorio
export const generarID = () => Math.random().toString(36).substring(2, 10);
