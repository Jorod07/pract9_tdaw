import { Libro } from '../entidades/Libro.js';
import { Usuario } from '../entidades/Usuario.js';
import { Prestamo } from '../entidades/Prestamo.js';

export class BibliotecaService {
  constructor() {
    this.libros = [];
    this.usuarios = [];
    this.prestamos = [];
  }
  // LIBROS

  // Tradicional: agregar libro
  agregarLibro(libro) {
    if (!(libro instanceof Libro)) {
      throw new Error("El objeto no es una instancia de Libro");
    }
    this.libros.push(libro);
  }

  // Método flecha: buscar libro por ISBN
  buscarLibroPorISBN = (isbn) => {
    return this.libros.find(l => l.isbn === isbn) || null;
  };

  // USUARIOS

  agregarUsuario(usuario) {
    if (!(usuario instanceof Usuario)) {
      throw new Error("El objeto no es una instancia de Usuario");
    }
    this.usuarios.push(usuario);
  }

  buscarUsuarioPorID = (id) => {
    return this.usuarios.find(u => u.id === id) || null;
  };

  // PRÉSTAMOS

  // Tradicional: registrar préstamo
  registrarPrestamo(usuarioID, isbnLibro) {
    const usuario = this.buscarUsuarioPorID(usuarioID);
    const libro = this.buscarLibroPorISBN(isbnLibro);

    if (!usuario || !libro) {
      return null;
    }

    if (!usuario.tomarPrestado(libro)) {
      return null;
    }

    const prestamo = new Prestamo(libro, usuario);
    this.prestamos.push(prestamo);
    return prestamo;
  }

  // Método flecha: registrar devolución
  registrarDevolucion = (usuarioID, isbnLibro) => {
    const usuario = this.buscarUsuarioPorID(usuarioID);
    const libro = this.buscarLibroPorISBN(isbnLibro);

    if (!usuario || !libro) return null;

    const prestamo = this.prestamos.find(
      p => p.usuario.id === usuarioID && p.libro.isbn === isbnLibro && !p.fechaDevolucion
    );

    if (!prestamo) return null;

    prestamo.registrarDevolucion();
    usuario.devolverLibro(libro);

    return prestamo.multa;
  };

  
  // CONSULTAS
  
  // Tradicional: préstamos de un usuario
  prestamosDeUsuario(idUsuario) {
    return this.prestamos.filter(p => p.usuario.id === idUsuario);
  }

  // Método flecha: multas pendientes de un usuario
  multasPendientesUsuario = (idUsuario) => {
    const prestamos = this.prestamosDeUsuario(idUsuario);
    return prestamos.reduce((acc, p) => acc + p.multa, 0);
  };
}
