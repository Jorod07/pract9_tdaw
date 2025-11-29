export class Usuario {
  constructor(nombre, id) {
    this.nombre = nombre;
    this.id = id;
    this.librosPrestados = [];
    this.historial = [];
  }

  // Método tradicional: tomar un libro prestado
  tomarPrestado(libro) {
    if (libro.prestar()) {
      this.librosPrestados.push(libro);
      this.historial.push(`Prestó: ${libro.titulo}`);
      return true;
    }
    return false;
  }

  // Método flecha: devolver un libro
  devolverLibro = (libro) => {
    const index = this.librosPrestados.indexOf(libro);

    if (index !== -1) {
      this.librosPrestados.splice(index, 1);
      libro.devolver();
      this.historial.push(`Devolvió: ${libro.titulo}`);
      return true;
    }
    return false;
  };

  // Getter: devuelve el total de préstamos que ha hecho el usuario
  get totalPrestamos() {
    return this.historial.length;
  }

  // Método que usa funciones previas: lista de títulos prestados
  listaPrestados() {
    return this.librosPrestados.map(l => l.titulo);
  }

  // Método estático: crear un usuario demo
  static crearUsuarioDemo = () => new Usuario("Usuario Demo", "000");
}
