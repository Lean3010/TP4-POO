// 1- Crea un objeto llamado auto que tenga algunas características como el color, marca, modelo y si está encendido o apagado. Crea los métodos necesarios para permitir encender y apagar el auto.

//const auto = {
//  color: "Rojo",
//  marca: "Toyota",
//  modelo: "Corolla",
//  encendido: false, 

//  encender() {
//    if (!this.encendido) {
//      this.encendido = true;
//      console.log("El auto está encendido 🚗💨");
//    } else {
//      console.log("El auto ya estaba encendido.");
//    }
//  },

//  apagar() {
//    if (this.encendido) {
//      this.encendido = false;
//      console.log("El auto está apagado 🛑");
//    } else {
//      console.log("El auto ya estaba apagado.");
 //   }
//  }
//};

// Uso:
//auto.encender(); // El auto está encendido 🚗💨
//auto.encender(); // El auto ya estaba encendido.
//auto.apagar();   // El auto está apagado 🛑

// 2-Escribe un programa que cree un objeto "cuenta" 

//class Cuenta {
//  constructor(titular) {
 //   this.titular = titular;
 //   this.saldo = 0;
 // }

 // ingresar(cantidad) {
  //  if (cantidad > 0) {
  //    this.saldo += cantidad;
  //    console.log(`Has ingresado $${cantidad}.`);
  //  } else {
  //    console.log("La cantidad a ingresar debe ser positiva.");
 //   }
 // }

 // extraer(cantidad) {
  //  if (cantidad > 0 && cantidad <= this.saldo) {
  //    this.saldo -= cantidad;
 //     console.log(`Has retirado $${cantidad}.`);
 //   } else {
  //    console.log("No se puede retirar esa cantidad. Saldo insuficiente.");
 //   }
 // }

 // informar() {
  //  return `Titular: ${this.titular} | Saldo actual: $${this.saldo}`;
//  }
//}

// --- Uso de la clase ---
//const cuenta1 = new Cuenta("Alex");

//console.log(cuenta1.informar()); // Estado inicial
//cuenta1.ingresar(1000);
//console.log(cuenta1.informar()); // Después de ingresar
//cuenta1.extraer(300);
//console.log(cuenta1.informar()); // Después de extraer


// 3-Escribe una clase que permita crear distintos objetos “rectángulos”, con las propiedades de alto y ancho, mas los métodos necesarios para modificar y mostrar sus propiedades, calcular el perímetro y el área

//class Rectangulo {
//  constructor(ancho, alto) {
 //   this.ancho = ancho;
 //   this.alto = alto;
//  }

  // --- Métodos para modificar ---
 // setAncho(nuevoAncho) {
  //  if (nuevoAncho > 0) {
  //    this.ancho = nuevoAncho;
 //   } else {
 //     console.log("El ancho debe ser mayor que 0.");
 //   }
 // }

 // setAlto(nuevoAlto) {
  //  if (nuevoAlto > 0) {
  //    this.alto = nuevoAlto;
  //  } else {
  //    console.log("El alto debe ser mayor que 0.");
 //   }
 // }

  // --- Mostrar propiedades ---
 // mostrar() {
  //  return `Rectángulo → Ancho: ${this.ancho}, Alto: ${this.alto}`;
  //}

  // --- Calcular área ---
 // calcularArea() {
 //   return this.ancho * this.alto;
 // }

  // --- Calcular perímetro ---
 // calcularPerimetro() {
 //   return 2 * (this.ancho + this.alto);
//  }
//}

// --- Uso de la clase ---
//const r1 = new Rectangulo(10, 5);

//console.log(r1.mostrar());                 // Rectángulo → Ancho: 10, Alto: 5
//console.log("Área:", r1.calcularArea());   // Área: 50
//console.log("Perímetro:", r1.calcularPerimetro()); // Perímetro: 30

// Modificando valores
//r1.setAncho(20);
//r1.setAlto(15);

//console.log(r1.mostrar());                 // Rectángulo → Ancho: 20, Alto: 15
//console.log("Área:", r1.calcularArea());   // Área: 300
//console.log("Perímetro:", r1.calcularPerimetro()); // Perímetro: 70

// 4- Escribe una clase Producto para crear objetos. Estos objetos, deben presentar las propiedades código, nombre y precio, además del método imprime datos, el cual escribe por pantalla los valores de sus propiedades.
//Posteriormente, cree tres instancias de este objeto y guárdalas en un array.
//Por último, utilice el método imprime datos para mostrar por pantalla los valores de los tres objetos instanciados

//class Producto {
 // constructor(codigo, nombre, precio) {
 //   this.codigo = codigo;
 //   this.nombre = nombre;
 //   this.precio = precio;
 // }

  // Método para imprimir datos del producto
//  imprimeDatos() {
//    console.log(`Código: ${this.codigo} | Nombre: ${this.nombre} | Precio: $${this.precio}`);
//  }
//}

// --- Crear instancias ---
//const producto1 = new Producto(1, "Mouse Gamer", 3500);
//const producto2 = new Producto(2, "Teclado Mecánico", 12500);
//const producto3 = new Producto(3, "Monitor 24''", 56000);

// --- Guardarlas en un array ---
//const productos = [producto1, producto2, producto3];

// --- Mostrar datos con el método ---
//productos.forEach(prod => prod.imprimeDatos());

// 4- Escribe una clase Producto para crear objetos. Estos objetos, deben presentar las propiedades código, nombre y precio, además del método imprime datos, el cual escribe por pantalla los valores de sus propiedades.

//class Producto {
//  constructor(codigo, nombre, precio) {
//    this.codigo = codigo;
//    this.nombre = nombre;
//    this.precio = precio;
 // }

  // Método para imprimir datos del producto
 // imprimeDatos() {
 //   console.log(`Código: ${this.codigo} | Nombre: ${this.nombre} | Precio: $${this.precio}`);
 // }
//}

// --- Crear instancias ---
//const producto1 = new Producto(1, "Mouse Gamer", 3500);
//const producto2 = new Producto(2, "Teclado Mecánico", 12500);
//const producto3 = new Producto(3, "Monitor 24''", 56000);

// --- Guardarlas en un array ---
//const productos = [producto1, producto2, producto3];

// --- Mostrar datos con el método ---
//productos.forEach(prod => prod.imprimeDatos());


// 5- Crea una clase llamada Persona que siga las siguientes condiciones: Sus propiedades son: nombre, edad, DNI, sexo (H hombre, M mujer), peso y altura, año de nacimiento.

//class Persona {
 // constructor(nombre, edad, sexo, peso, altura, anioNacimiento) {
 //   this.nombre = nombre;
 //   this.edad = edad;
  //  this.sexo = sexo; // "H" o "M"
 //   this.peso = peso;
 //   this.altura = altura;
 //   this.anioNacimiento = anioNacimiento;
 //   this.dni = this.generaDNI(); // Se genera automáticamente
//  }

  // Método: muestra generación
 // mostrarGeneracion() {
 //   let generacion = "";
 //   let rasgo = "";

 //   if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
 //     generacion = "Generación Z";
 //     rasgo = "Irreverencia";
 //   } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
  //    generacion = "Generación Y (Millennials)";
  //    rasgo = "Frustración";
 //   } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
 //     generacion = "Generación X";
 //     rasgo = "Obsesión por el éxito";
 //   } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
 //     generacion = "Baby Boom";
 //     rasgo = "Ambición";
 //   } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
 //     generacion = "Silent Generation";
 //     rasgo = "Austeridad";
 //   } else {
 //     generacion = "Fuera de rango";
//      rasgo = "Desconocido";
//    }

//    return `${this.nombre} pertenece a la ${generacion}. Rasgo característico: ${rasgo}`;
//  }

  // Método: verificar si es mayor de edad
//  esMayorDeEdad() {
//    return this.edad >= 18
//      ? `${this.nombre} es mayor de edad ✅`
//      : `${this.nombre} es menor de edad ❌`;
//  }

  // Método: mostrar todos los datos
 // mostrarDatos() {
 //   return `
 //   Nombre: ${this.nombre}
 //   Edad: ${this.edad}
 //   DNI: ${this.dni}
 //   Sexo: ${this.sexo}
  //  Peso: ${this.peso}kg
  //  Altura: ${this.altura}m
  //  Año de nacimiento: ${this.anioNacimiento}
 //   `;
 // }

  // Método: generar un DNI aleatorio de 8 cifras
//  generaDNI() {
//    return Math.floor(10000000 + Math.random() * 90000000);
//  }
//}

// --- Ejemplo de uso ---
//const persona1 = new Persona("Alex", 25, "H", 70, 1.75, 1998);

//console.log(persona1.mostrarDatos());
//console.log(persona1.mostrarGeneracion());
//console.log(persona1.esMayorDeEdad());


// 6- Crear una clase Libro que contenga al menos las siguientes propiedades: ISBN Título Autor Número de páginas

//class Libro {
//  constructor(isbn, titulo, autor, numPaginas) {
//    this.isbn = isbn;
//    this.titulo = titulo;
//    this.autor = autor;
//    this.numPaginas = numPaginas;
//  }

  // --- Getters ---
//  getISBN() { return this.isbn; }
//  getTitulo() { return this.titulo; }
//  getAutor() { return this.autor; }
//  getNumPaginas() { return this.numPaginas; }

  // --- Setters ---
 /// setISBN(nuevoISBN) { this.isbn = nuevoISBN; }
 // setTitulo(nuevoTitulo) { this.titulo = nuevoTitulo; }
 // setAutor(nuevoAutor) { this.autor = nuevoAutor; }
 // setNumPaginas(nuevoNumPaginas) { this.numPaginas = nuevoNumPaginas; }

  // --- Mostrar información del libro ---
 // mostrarLibro() {
 //   return `El libro "${this.titulo}" con ISBN ${this.isbn}, creado por el autor ${this.autor}, tiene ${this.numPaginas} páginas.`;
 // }
}

// --- Crear 2 objetos libros ---
const libro1 = new Libro("978-84-376-0494-7", "Cien Años de Soledad", "Gabriel García Márquez", 496);
const libro2 = new Libro("978-84-339-7981-6", "El Señor de los Anillos", "J.R.R. Tolkien", 1216);

// --- Mostrar datos ---
console.log(libro1.mostrarLibro());
console.log(libro2.mostrarLibro());

// --- Comparar cuál tiene más páginas ---
if (libro1.getNumPaginas() > libro2.getNumPaginas()) {
  console.log(`"${libro1.getTitulo()}" tiene más páginas.`);
} else if (libro1.getNumPaginas() < libro2.getNumPaginas()) {
  console.log(`"${libro2.getTitulo()}" tiene más páginas.`);
} else {
  console.log(`Ambos libros tienen la misma cantidad de páginas.`);
}

