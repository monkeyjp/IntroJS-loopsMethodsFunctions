// Ejercicio 1: Contador de pasos diarios

// Enunciado:
// Estás registrando tus pasos del día cada hora. Dado un arreglo con los pasos caminados por hora, suma el total usando un loop.


const pasosPorHora = [450, 600, 1200, 900, 700, 1500, 800];
let totalPasos = 0;

for (let i = 0; i < pasosPorHora.length; i++) {
  totalPasos += pasosPorHora[i];
}

console.log("Total de pasos:", totalPasos);


// Ejercicio 2: Verificar si un producto está en oferta

// Enunciado:
// Tienes una lista de productos en oferta. Escribe un loop que busque si un producto específico está en la lista.

// Código resuelto:

const productosOferta = ["pan", "leche", "arroz", "huevos"];
const productoBuscado = "arroz";
let encontrado = false;

for (let producto of productosOferta) {
  if (producto === productoBuscado) {
    encontrado = true;
    break; //-------------------------------------------------------------------- POR QUE EL BREAK ? 

    //     ✔ ¿Qué hace break?

    // break detiene por completo el loop inmediatamente.

    // ✔ ¿Por qué usarlo aquí?

    // Porque una vez que encuentras el producto, ya no necesitas seguir revisando los demás elementos.
  }
}

console.log(encontrado ? "El producto está en oferta" : "No está en oferta");


// Ejercicio 3: Cuenta regresiva para salir de casa

// Enunciado:
// Simula una cuenta regresiva de 5 a 1 antes de salir de casa.

// Código resuelto:

for (let i = 5; i >= 1; i--) {
  console.log("Saliendo en:", i);
}


// 2. MÉTODOS DE ARREGLO

// Ejemplos prácticos usando .map(), .filter(), .reduce(), .find()…

// 🔹 Ejercicio 4: Calcular precios con IVA

// Enunciado:
// Tienes un arreglo de precios sin IVA. Usa .map() para generar un nuevo arreglo con el 21% de IVA aplicado.

// Código resuelto:


const precios = [100, 250, 80, 60];
const preciosConIVA = precios.map(precio => precio * 1.21);

console.log(preciosConIVA);


// Ejercicio 5: Filtrar gastos mayores a 100€

// Enunciado:
// De una lista de gastos diarios, quédate solo con los que superen 100€ usando .filter().

// Código resuelto:

const gastos = [50, 120, 300, 20, 180];
const gastosGrandes = gastos.filter(gasto => gasto > 100);

console.log(gastosGrandes);


// Ejercicio 6: Total gastado en el mes

// Enunciado:
// Suma todos los gastos del mes usando .reduce().

// Código resuelto:

const gastosMensuales = [200, 350, 100, 600, 150];
const total = gastosMensuales.reduce((acc, gasto) => acc + gasto, 0);

console.log("Total gastado:", total);


// Ejercicio 7: Buscar un contacto

// Enunciado:
// En tu lista de contactos, encuentra el contacto llamado "Ana" usando .find().

// Código resuelto:

const contactos = [
  { nombre: "Luis", telefono: "123" },
  { nombre: "Ana", telefono: "456" },
  { nombre: "Pedro", telefono: "789" },
  { nombre: "Ana", telefono: "987" }, //--------------------------------------------------------------------------QUE PASA SI HAY DOS ANA??
  //   ✔ ¿Qué hace .find()?

  // .find() devuelve solo el primer elemento que cumpla la condición.

  // ✔ Entonces, ¿qué devuelve en este caso?

  // Devuelve el primer objeto "Ana":

  // { nombre: "Ana", telefono: "456" }


  // La segunda "Ana" con teléfono "987" nunca se devuelve.

  // 🟦 ¿Qué hacer si quieres TODAS las "Ana"?

  // Entonces deberías usar .filter():
];

const contactoAna = contactos.find(c => c.nombre === "Ana");

console.log(contactoAna);


// 3. FUNCIONES

// Ejercicios de funciones aplicadas a situaciones reales.

// 🔹 Ejercicio 8: Función para calcular descuento

// Enunciado:
// Escribe una función que reciba un precio y un porcentaje de descuento y devuelva el precio final.

// Código resuelto:

function calcularDescuento(precio, descuento) {
  const ahorro = precio * (descuento / 100);
  return precio - ahorro;
}

console.log(calcularDescuento(100, 20)); // 80


// Ejercicio 9: Función para convertir temperaturas

// Enunciado:
// Crea una función que convierta grados Celsius a Fahrenheit.

// Código resuelto:

function celsiusAFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

console.log(celsiusAFahrenheit(25)); // 77


// 🧩 Ejercicio 1 — Función sin parámetros: mostrar menú del día
// 🎯 Objetivo:

// Que el alumno entienda cuándo NO es necesario pasar parámetros.
// 📝 Enunciado:
// En una cafetería, todos los días se muestra el mismo menú básico al iniciar el sistema:
// Café
// Té
// Sándwich
// Jugo natural
// Crea una función llamada mostrarMenu() que no reciba parámetros y simplemente muestre el menú en consola.
// Luego, llama a la función desde tu programa.
// ✔ Pistas conceptuales para el alumno:
// Si la función siempre hace lo mismo, no necesita parámetros.
// Su propósito es solo mostrar información.

// 💡 Posible solución:
function mostrarMenu() {
  console.log("MENÚ DEL DÍA:");
  console.log("- Café");
  console.log("- Té");
  console.log("- Sándwich");
  console.log("- Jugo natural");
}

mostrarMenu();


// Ejercicio 3 — Función que llama a otras funciones (dividir problema)
// 🎯 Objetivo:
// Aprender funciones auxiliares, dividir problemas y componer funciones.
// 📝 Enunciado:
// Vas a programar un pequeño sistema de facturación.
// Necesitas una función principal llamada crearFactura() que haga lo siguiente:
// Calcular el subtotal de la compra.
// Calcular el IVA (21%).
// Calcular el total final.
// Mostrar los valores en consola.
// Para esto, deberás crear funciones más pequeñas, por ejemplo:
// calcularSubtotal()
// calcularIVA()
// calcularTotal()
// Cada una debe cumplir un propósito específico.
// Finalmente, crearFactura() debe llamar a las demás funciones.
// Los datos de ejemplo son:
// precios = [100, 50, 20]
// ✔ Reflexión para el alumno:
// ¿Qué hacen las funciones pequeñas?
// ¿Qué debe recibir cada una?
// ¿Qué hace la función grande? Orquesta todo.
// 💡 Posible solución:
function calcularSubtotal(precios) {
  let subtotal = 0;
  for (let precio of precios) {
    subtotal += precio;
  }
  return subtotal;
}

function calcularIVA(subtotal) {
  return subtotal * 0.21;
}

function calcularTotal(subtotal, iva) {
  return subtotal + iva;
}

function crearFactura() {
  const precios = [100, 50, 20];

  const subtotal = calcularSubtotal(precios);
  const iva = calcularIVA(subtotal);
  const total = calcularTotal(subtotal, iva);

  console.log("Subtotal:", subtotal);
  console.log("IVA:", iva.toFixed(2));
  console.log("Total:", total);
}

crearFactura();


// Ejercicio 5 — Función que no recibe parámetros pero sí devuelve algo
// 🎯 Objetivo:
// Que vean que una función sin parámetros sí puede devolver valores.
// 📝 Enunciado:
// Crea una función generarCodigoPromocional() que no reciba parámetros, pero:
// genere un número aleatorio entre 1000 y 9999
// lo devuelva como string
// lo muestre en consola
// 💡 Posible solución:
function generarCodigoPromocional() {
  const codigo = Math.floor(Math.random() * 9000 ) + 1000;
  return "PROMO-" + codigo;
}

const codigo = generarCodigoPromocional();
console.log("Tu código es:", codigo);