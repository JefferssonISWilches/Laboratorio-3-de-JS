function Carrito() {
  this.productos = []; // Punto 1: array vacío
  this.total = 0;      // Punto 1: total inicial

  this.agregarProducto = function(nombre, precio) {
    this.productos.push({ nombre: nombre, precio: precio });
    this.total += precio;
  };

  this.calcularDescuento = function() {
    if (this.total > 100) {
      let descuento = this.total * 0.10;
      console.log("Descuento del 10% aplicado. Total con descuento: $" + (this.total - descuento));
    } else if (this.total > 50) {
      let descuento = this.total * 0.05;
      console.log("Descuento del 5% aplicado. Total con descuento: $" + (this.total - descuento));
    } else {
      console.log("Total sin descuento: $" + this.total);
    }
  };
}

// Prueba
const miCarrito = new Carrito();

miCarrito.agregarProducto("Audífonos", 30);
miCarrito.agregarProducto("Mouse gamer", 40);
miCarrito.agregarProducto("Teclado mecánico", 50);

miCarrito.calcularDescuento(); // Aplica 10% porque el total es 120