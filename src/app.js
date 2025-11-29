import { Libro } from './entidades/Libro.js';
import { Usuario } from './entidades/Usuario.js';
import { Prestamo } from './entidades/Prestamo.js';
import { BibliotecaService } from './servicios/BibliotecaService.js';
import { formatearFechaFlecha, convertirMayus, generarID, anioActual } from './helpers/Funciones.js';

console.log("=== Sistema de Biblioteca (Práctica 9) ===\n");

const servicio = new BibliotecaService();

// ----------------------------
// CREAR LIBROS Y USUARIOS
// ----------------------------
const libro1 = new Libro("El principito", "Antoine de Saint-Exupéry", "123456");
const libro2 = Libro.crearLibroDemo();

const usuario1 = new Usuario("Montserrat", "U001");
const usuario2 = Usuario.crearUsuarioDemo();

// ----------------------------
// REGISTRO EN EL SERVICIO
// ----------------------------
servicio.agregarLibro(libro1);
servicio.agregarLibro(libro2);

servicio.agregarUsuario(usuario1);
servicio.agregarUsuario(usuario2);

console.log("Libros registrados:");
console.log(servicio.libros);
console.log("\nUsuarios registrados:");
console.log(servicio.usuarios);

// ----------------------------
// PRÉSTAMO
// ----------------------------
console.log("\n--- Registrando préstamo ---");
const prestamo = servicio.registrarPrestamo("U001", "123456");

if (prestamo) {
  console.log("Préstamo realizado:");
  console.log(prestamo.infoPrestamo());
} else {
  console.log("No se pudo realizar el préstamo.");
}

// ----------------------------
// DEVOLUCIÓN
// ----------------------------
console.log("\n--- Registrando devolución ---");

const multa = servicio.registrarDevolucion("U001", "123456");

console.log(multa !== null
  ? `Devolución registrada. Multa: $${multa}`
  : "No se pudo devolver el libro."
);

// ----------------------------
// PROBAR HELPERS
// ----------------------------
console.log("\n--- Probando helpers ---");
console.log("Fecha formateada:", formatearFechaFlecha(new Date()));
console.log("MAYÚSCULAS:", convertirMayus("práctica de javascript"));
console.log("ID aleatorio:", generarID());
console.log("Año actual:", anioActual());

console.log("\n=== FIN DEL PROGRAMA ===");
