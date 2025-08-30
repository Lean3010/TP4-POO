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
//}

// --- Crear 2 objetos libros ---
//const libro1 = new Libro("978-84-376-0494-7", "Cien Años de Soledad", "Gabriel García Márquez", 496);
//const libro2 = new Libro("978-84-339-7981-6", "El Señor de los Anillos", "J.R.R. Tolkien", 1216);

// --- Mostrar datos ---
//console.log(libro1.mostrarLibro());
//console.log(libro2.mostrarLibro());

// --- Comparar cuál tiene más páginas ---
//if (libro1.getNumPaginas() > libro2.getNumPaginas()) {
//  console.log(`"${libro1.getTitulo()}" tiene más páginas.`);
//} else if (libro1.getNumPaginas() < libro2.getNumPaginas()) {
//  console.log(`"${libro2.getTitulo()}" tiene más páginas.`);
//} else {
//  console.log(`Ambos libros tienen la misma cantidad de páginas.`);
//}


// // 7- Nos piden realizar una agenda telefónica de contactos.

// Un contacto está definido por un nombre y un teléfono. Se considera que un contacto es igual a otro cuando sus nombres son iguales.

// Una agenda de contactos está formada por un conjunto de contactos. Se podrá crear de dos formas, indicando nosotros el tamaño o con un tamaño por defecto (10).

// Los métodos de la agenda serán los siguientes:

// aniadirContacto(Contacto): Añade un contacto a la agenda, sino la agenda no puede almacenar más contactos indicar por pantalla.
// existeContacto(Contacto): indica si el contacto pasado existe o no.
// listarContactos(): Lista toda la agenda
// buscarContacto(nombre): busca un contacto por su nombre y muestra su teléfono.
// eliminarContacto(Contacto c): elimina el contacto de la agenda, indica si se ha eliminado o no por pantalla
// agendaLlena(): indica si la agenda está llena.
// huecosLibres(): indica cuántos contactos más podemos ingresar.

// Crea un menú con opciones que serán seleccionadas por el usuario usando un prompt, las salidas de las operaciones seleccionadas por el usuario se pueden mostrar en pantalla y  por consola.


class Contacto {
  constructor(nombre, telefono) {
    this.nombre = nombre;
    this.telefono = telefono;
  }

  // Dos contactos son iguales si tienen el mismo nombre
  esIgual(otroContacto) {
    return this.nombre.toLowerCase() === otroContacto.nombre.toLowerCase();
  }
}

class Agenda {
  constructor(tamano = 10) {
    this.tamano = tamano;
    this.contactos = [];
  }

  aniadirContacto(contacto) {
    if (this.agendaLlena()) {
      console.log("La agenda está llena, no se puede añadir más contactos.");
      alert("La agenda está llena, no se puede añadir más contactos.");
      return;
    }
    if (this.existeContacto(contacto)) {
      console.log(`El contacto con nombre "${contacto.nombre}" ya existe.`);
      alert(`El contacto con nombre "${contacto.nombre}" ya existe.`);
      return;
    }
    this.contactos.push(contacto);
    console.log(`Contacto "${contacto.nombre}" añadido correctamente.`);
    alert(`Contacto "${contacto.nombre}" añadido correctamente.`);
  }

  existeContacto(contacto) {
    return this.contactos.some(c => c.esIgual(contacto));
  }

  listarContactos() {
    if (this.contactos.length === 0) {
      console.log("La agenda está vacía.");
      alert("La agenda está vacía.");
      return;
    }
    let lista = "Contactos en la agenda:\n";
    this.contactos.forEach((c, i) => {
      lista += `${i + 1}. ${c.nombre} - ${c.telefono}\n`;
    });
    console.log(lista);
    alert(lista);
  }

  buscarContacto(nombre) {
    const contacto = this.contactos.find(c => c.nombre.toLowerCase() === nombre.toLowerCase());
    if (contacto) {
      console.log(`Teléfono de ${contacto.nombre}: ${contacto.telefono}`);
      alert(`Teléfono de ${contacto.nombre}: ${contacto.telefono}`);
    } else {
      console.log(`No se encontró contacto con el nombre "${nombre}".`);
      alert(`No se encontró contacto con el nombre "${nombre}".`);
    }
  }

  eliminarContacto(contacto) {
    const index = this.contactos.findIndex(c => c.esIgual(contacto));
    if (index !== -1) {
      this.contactos.splice(index, 1);
      console.log(`Contacto "${contacto.nombre}" eliminado correctamente.`);
      alert(`Contacto "${contacto.nombre}" eliminado correctamente.`);
    } else {
      console.log(`No se encontró el contacto "${contacto.nombre}" para eliminar.`);
      alert(`No se encontró el contacto "${contacto.nombre}" para eliminar.`);
    }
  }

  agendaLlena() {
    return this.contactos.length >= this.tamano;
  }

  huecosLibres() {
    return this.tamano - this.contactos.length;
  }
}

// Función para mostrar el menú y gestionar las opciones
function menuAgenda() {
  let tamano = prompt("Ingrese el tamaño de la agenda (deje vacío para tamaño por defecto 10):");
  tamano = tamano ? parseInt(tamano) : 10;
  if (isNaN(tamano) || tamano <= 0) {
    alert("Tamaño inválido, se usará el tamaño por defecto 10.");
    tamano = 10;
  }

  const agenda = new Agenda(tamano);

  let opcion;
  do {
    opcion = prompt(
      "Agenda Telefónica\n" +
      "1. Añadir contacto\n" +
      "2. Comprobar si existe contacto\n" +
      "3. Listar contactos\n" +
      "4. Buscar contacto por nombre\n" +
      "5. Eliminar contacto\n" +
      "6. Comprobar si agenda está llena\n" +
      "7. Mostrar huecos libres\n" +
      "0. Salir\n" +
      "Ingrese una opción:"
    );

    switch (opcion) {
      case "1":
        const nombreAdd = prompt("Ingrese el nombre del contacto:");
        const telefonoAdd = prompt("Ingrese el teléfono del contacto:");
        if (nombreAdd && telefonoAdd) {
          const nuevoContacto = new Contacto(nombreAdd.trim(), telefonoAdd.trim());
          agenda.aniadirContacto(nuevoContacto);
        } else {
          alert("Nombre y teléfono son obligatorios.");
        }
        break;

      case "2":
        const nombreCheck = prompt("Ingrese el nombre del contacto a comprobar:");
        if (nombreCheck) {
          const contactoCheck = new Contacto(nombreCheck.trim(), "");
          const existe = agenda.existeContacto(contactoCheck);
          alert(existe ? "El contacto existe." : "El contacto no existe.");
          console.log(existe ? "El contacto existe." : "El contacto no existe.");
        }
        break;

      case "3":
        agenda.listarContactos();
        break;

      case "4":
        const nombreBuscar = prompt("Ingrese el nombre del contacto a buscar:");
        if (nombreBuscar) {
          agenda.buscarContacto(nombreBuscar.trim());
        }
        break;

      case "5":
        const nombreEliminar = prompt("Ingrese el nombre del contacto a eliminar:");
        if (nombreEliminar) {
          const contactoEliminar = new Contacto(nombreEliminar.trim(), "");
          agenda.eliminarContacto(contactoEliminar);
        }
        break;

      case "6":
        const llena = agenda.agendaLlena();
        alert(llena ? "La agenda está llena." : "La agenda NO está llena.");
        console.log(llena ? "La agenda está llena." : "La agenda NO está llena.");
        break;

      case "7":
        const huecos = agenda.huecosLibres();
        alert(`Quedan ${huecos} huecos libres en la agenda.`);
        console.log(`Quedan ${huecos} huecos libres en la agenda.`);
        break;

      case "0":
        alert("Saliendo de la agenda.");
        break;

      default:
        alert("Opción no válida, intente de nuevo.");
    }
  } while (opcion !== "0");
}

// Ejecutar el menú
menuAgenda();

