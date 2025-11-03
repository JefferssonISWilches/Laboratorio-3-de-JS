function Libro(titulo, autor) {
  this.titulo = titulo;   
  this.autor = autor;
  this.prestado = false;

  this.prestar = function() {
    if (!this.prestado) {
      this.prestado = true;
      return this.titulo + " ya ha sido prestado.";
    } else {
      return "Error: " + this.titulo + " ya esta prestado.";
    }
  };
}

const libro1 = new Libro("La peste", "Camus");
const libro2 = new Libro("Mitos y leyendas de Colombia", "Fabio Silva Vallejo");
const libro3 = new Libro("El Quijote", "Cervantes");

console.log(libro1.prestar()); 
console.log(libro1.prestar()); 

console.log(libro2.prestar()); 
console.log(libro2.prestar()); 

console.log(libro3.prestar()); 
console.log(libro3.prestar()); 
