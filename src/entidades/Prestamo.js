import { Libro } from './Libro.js';
import { Usuario } from './Usuario.js';

export class Prestamo {
  constructor(libro, usuario) {
    if (!(libro instanceof Libro)) {
      throw new Error('El objeto libro no es una instancia de Libro');
    }
    if (!(usuario instanceof Usuario)) {
      throw new Error('El objeto usuario no es una instancia de Usuario');
    }

    this.libro = libro;
    this.usuario = usuario;
    this.fechaPrestamo = new Date();
    this.fechaDevolucion = null;
    this.multa = 0;
  }

  // Tradicional: registrar devolución
  registrarDevolucion() {
    if (this.fechaDevolucion) return this.multa; // ya devuelto

    this.fechaDevolucion = new Date();
    this.libro.devolver();
    this.calcularMulta();
    return this.multa;
  }

  // Arrow function: calcular multa ($2 por día de retraso)
  calcularMulta = () => {
    if (!this.fechaDevolucion) return 0;

    const dias = this._diasTranscurridos();
    const diasBase = 15;
    const diasRetraso = Math.max(0, dias - diasBase);

    this.multa = diasRetraso * 2;
    return this.multa;
  };

  // “Privado” por convención: calcula días entre préstamo y devolución
  _diasTranscurridos() {
    if (!this.fechaDevolucion) return 0;

    const msPorDia = 1000 * 60 * 60 * 24;
    const diffMs = this.fechaDevolucion - this.fechaPrestamo;
    return Math.floor(diffMs / msPorDia);
  }

  // Método con arrow function interna
  infoPrestamo() {
    const estado = () =>
      this.fechaDevolucion ? 'Devuelto' : 'En préstamo';

    const fechaPrestamoStr = this.fechaPrestamo.toLocaleDateString();
    const fechaDevolucionStr = this.fechaDevolucion
      ? this.fechaDevolucion.toLocaleDateString()
      : 'Sin devolver';

    return `Préstamo de "${this.libro.titulo}" a ${this.usuario.nombre}
Estado: ${estado()}
Fecha préstamo: ${fechaPrestamoStr}
Fecha devolución: ${fechaDevolucionStr}
Multa: $${this.multa}`;
  }
}
