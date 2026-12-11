import { usuarios, videojuegos } from "./data.js";
import { createNode } from "./utils.js";

// Botón Iniciar sesión / Registrar
let botonRegistro = document.getElementById("btn-toggle-auth");

let mainPage = document.getElementsByClassName("container shop")[0];

/**
 * Evento click para mostrar o ocultar la seccion de login y registro de un usuario
 */
botonRegistro.addEventListener("click", () => {
  if (document.getElementById("auth-section").className === "auth-section") {
    document.getElementById("auth-section").className = "auth-section hidden";
    mainPage.className = "container shop";
  } else {
    document.getElementById("auth-section").className = "auth-section";
    mainPage.className = "container shop hidden";
  }
});

// Formulario de registro

let botonRegistrarse = document.getElementsByClassName(
  "btn btn-primary btn-block",
)[1];

// Inputs del registro
let nombreRegistro = document.getElementsByClassName("reg-user").value;
let emailRegistro = document.getElementsByClassName("reg-email").value;
let passwordRegistro = document.getElementsByClassName("reg-password").value;

// Expresiones regulares
let regExpNombreRegistro = new RegExp("[aA-zZ]");
let regExpEmaileRegistro = new RegExp(
  "^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-zA-Z]{2,}$",
);
let regExpPasswordRegistro = new RegExp("");

/**
 * Evento click para registrar usuario
 */
botonRegistrarse.addEventListener("click", (e) => {
  e.preventDefault();

  try {
    if (
      !regExpNombreRegistro.test(nombreRegistro && nombreRegistro.length < 4)
    ) {
      throw new Error("Nombre de usuario no válido");
    }
  } catch (error) {
    document.getElementsByClassName("field-error")[0].innerText = error.message;
  }
  try {
    if (!regExpEmaileRegistro.test(emailRegistro)) {
      throw new Error("Email de usuario no válido");
    }
  } catch (error) {
    document.getElementsByClassName("field-error")[1].innerText = error.message;
  }
  try {
    if (!regExpPasswordRegistro.test(emailRegistro)) {
      throw new Error("Contraseña no válida");
    }
  } catch (error) {
    document.getElementsByClassName("field-error")[2].innerText = error.message;
  }

  if (
    document.getElementsByClassName("field-error")[0].innerText === "" &&
    document.getElementsByClassName("field-error")[1].innerText === "" &&
    document.getElementsByClassName("field-error")[2].innerText === ""
  ) {
    alert("Usuario registrado correctamente");
  }
});

// Formulario de inicio de sesión

let botonIniciarSesion = document.getElementsByClassName(
  "btn btn-primary btn-block",
)[0];
let botonCerrarSesion = document.getElementById("btn-logout");

/**
 * Evento click para iniciar sesión
 */
botonIniciarSesion.addEventListener("click", (e) => {
  e.preventDefault();

  let nombreInicioSesion = document.getElementsByName("login-user")[0].value;
  let passwordInicioSesion =
    document.getElementsByName("login-password")[0].value;

  // Recorremos todos los usuarios y comprobamos
  for (const user of usuarios) {
    if (nombreInicioSesion === "" && passwordInicioSesion === "") {
      document.getElementsByClassName("form-message")[0].innerText =
        "Rellena el usuario y la contraseña";
    }

    if (
      user.login !== nombreInicioSesion &&
      user.password !== passwordInicioSesion
    ) {
      document.getElementsByClassName("form-message")[0].innerText =
        "Login y contraseña incorrectas";
    } else if (user.login !== nombreInicioSesion) {
      document.getElementsByClassName("form-message")[0].innerText =
        "Login incorrecto";
    } else if (user.password !== passwordInicioSesion) {
      document.getElementsByClassName("form-message")[0].innerText =
        "Contraseña incorrecta";
    } else if (
      user.login === nombreInicioSesion &&
      user.password === passwordInicioSesion
    ) {
      document.getElementById("btn-toggle-auth").className =
        "btn btn-primary hidden";
      document.getElementById("auth-section").className = "auth-section hidden";
      document.getElementById("user-zone").className = "user-zone";
      document.getElementById("user-name").innerText = nombreInicioSesion;
      document.getElementsByClassName("form-message")[0].innerText = "";
      mainPage.className = "container shop";
    }
  }
});

/**
 * Evento click para cerrar sesión
 */
botonCerrarSesion.addEventListener("click", (e) => {
  e.preventDefault();

  document.getElementsByName("login-user")[0].value = "";
  document.getElementsByName("login-password")[0].value = "";

  document.getElementById("btn-toggle-auth").className = "btn btn-primary";
  document.getElementById("auth-section").className = "auth-section";
  document.getElementById("user-zone").className = "user-zone hidden";
});

// ==================================================

// Catálogo de juegos

// Meterlo en <div id="catalog" class="catalog"></div>
let catalogoJuegos = document.getElementById("catalog");
let comboBoxGenero = document.getElementsByName("genero")[0];

// Crear tarjeta por cada juego del array de juegos
for (const juego of videojuegos) {
  catalogoJuegos.appendChild(crearTarjetaJuego(juego));

  // Rellenar desplegable de géneros sin repetidos
  let anadir = false;

  for (const element of comboBoxGenero) {
    if (element.value === juego.genero) {
      anadir = true;
    }
  }

  if (!anadir) {
    comboBoxGenero.appendChild(
      createNode("option", juego.genero, "", "", [{ value: juego.genero }]),
    );
  }
}

// ==================================================

// Carrito

let contadorCarrito = 0;
let botonFinalizarCompra = document.getElementsByClassName(
  "btn btn-primary btn-block btn-checkout",
)[0];
let total = 0;

// Abrir ventana ticket compra
botonFinalizarCompra.addEventListener("click", () => {
  miVentana = window.open("/src/ticket.html", "", "height=600,width=500");

  miVentana.onload = function () {};
});

// ===================================================

// FUNCIONES

/**
 * Función para crear la tarjeta de un juego
 */
function crearTarjetaJuego(juego) {
  // Tarjeta del juego (padre)
  let articleTarjeta = createNode("article", "", "", "", [{ class: "card" }]);
  articleTarjeta.setAttribute("data-id", juego.id);

  // Div donde meter la imagen (padre)
  let divImagenJuego = createNode("div", "", "", "", [
    { class: "card-img-wrap" },
  ]);

  // Hijos del divImagen
  let imagen = createNode("img", "", "", "", [{ class: "card-img" }]);
  imagen.setAttribute("src", juego.imagenPortada);

  let spanImg = createNode("span", juego.genero, "", "", [
    { class: "badge badge-genre" },
  ]);

  // Añadir hijos al divImagen
  divImagenJuego.appendChild(imagen);
  divImagenJuego.appendChild(spanImg);

  // ======================================

  // Div del body de la tarjeta (padre)
  let divBodyJuego = createNode("div", "", "", "", [{ class: "card-body" }]);

  // Hijos del divImagen
  let h3Juego = createNode("h3", juego.titulo, "", "", [
    { class: "card-title" },
  ]);

  // Aqui dentro van los spans
  let divPlataforma = createNode("div", "", "", "", [
    { class: "card-platforms" },
  ]);

  // Aqui dentro un div con dos parrafos y un botón
  let divFooter = createNode("div", "", "", "", [{ class: "card-footer" }]);

  // ======================================

  // Añadir hijos al divPlataforma
  for (const plataforma of juego.plataformas) {
    divPlataforma.appendChild(
      createNode("span", plataforma, "", "", [{ class: "platform-tag" }]),
    );
  }

  // Añadir hijos al divFooter
  let divParrafos = createNode("div", "", "", "");

  let pPrecio = createNode("p", juego.precio + " €", "", "", [
    { class: "card-price" },
  ]);

  let pStock = createNode("p", "Stock: " + juego.stock, "", "", [
    { class: "card-stock" },
  ]);

  let buttonAnadir = createNode("button", "Añadir", "", "", [
    { class: "btn btn-primary btn-add" },
  ]);

  if (juego.stock < 1) {
    pStock.innerText = "Agotado";
    pStock.className = "card-stock.out";
    buttonAnadir.setAttribute("disabled", true);
  } else if (juego.stock < 5) {
    pStock.innerText = "¡Últimas " + juego.stock + " uds.!";
    pStock.className = "card-stock.low";
  }

  divParrafos.appendChild(pPrecio);
  divParrafos.appendChild(pStock);

  divFooter.appendChild(divParrafos);
  divFooter.appendChild(buttonAnadir);

  // Añadir hijos al divBody
  divBodyJuego.appendChild(h3Juego);
  divBodyJuego.appendChild(divPlataforma);
  divBodyJuego.appendChild(divFooter);

  // ======================================

  // Añadir div a la tarjeta
  articleTarjeta.appendChild(divImagenJuego);
  articleTarjeta.appendChild(divBodyJuego);

  // Efecto hover en las tarjetas

  /**
   * Al entrar con el ratón, a la tarjeta se le pone un borde morado (#7c5cff)
   */
  articleTarjeta.addEventListener("mouseenter", (e) => {
    e.target.closest("article").style.borderColor = "#7c5cff";
  });

  /**
   * Al salir con el ratón, a la tarjeta se le quita el borde morado
   */
  articleTarjeta.addEventListener("mouseleave", (e) => {
    e.target.closest("article").style.borderColor = "";
  });

  // Botones añadir juego carrito
  buttonAnadir.addEventListener("click", () => {
    document.getElementById("cart-empty").className = "cart-empty hidden";
    contadorCarrito++;
    document.getElementById("cart-count").innerText = contadorCarrito;

    // Se añaden aquí: <ul id="cart-items" class="cart-items"></ul>
    let listaCarrito = document.getElementById("cart-items");

    // <li> (padre)
    let liCarrito = createNode("li", "", "", "", [{ class: "cart-item" }]);

    // Hijos de <li>
    let imgCarrito = createNode("img", "", "", "", [
      { src: juego.imagenPortada },
    ]);
    let divCarritoInfo = createNode("div", "", "", "", [
      { class: "cart-item-info" },
    ]);

    // Hijos de divCarritoInfo
    let parrafoCarritoTitulo = createNode("p", juego.titulo, "", "", [
      { class: "cart-item-title" },
    ]);
    let parrafoCarritoPrecio = createNode(
      "p",
      juego.precio +
        " € x " +
        contadorCarrito +
        " = " +
        juego.precio * contadorCarrito +
        " €",
      "",
      "",
      [{ class: "cart-item-price" }],
    );

    let total = juego.precio * contadorCarrito;

    let subtotal = document.getElementById("cart-subtotal");
    let envio = document.getElementById("cart-shipping");
    let totaFinal = document.getElementById("cart-total");

    subtotal.innerText = total.toFixed(2) + " €";
    envio.innerText = "3.99 €";
    totaFinal.innerText = (total + 3.99).toFixed(2) + " €";

    // Padre
    let divControl = createNode("div", "", "", "", [{ class: "qty-controls" }]);

    // Hijos
    let buttonMenos = createNode("button", "-", "", "", [{ class: "qty-btn" }]);
    let spanCantidad = createNode("span", contadorCarrito, "", "", [
      { class: "qty-value" },
    ]);
    let buttonMas = createNode("button", "+", "", "", [{ class: "qty-btn" }]);

    // Añadir a divControl
    divControl.appendChild(buttonMenos);
    divControl.appendChild(spanCantidad);
    divControl.appendChild(buttonMas);

    // Añadir a divCarritoInfo
    divCarritoInfo.appendChild(parrafoCarritoTitulo);
    divCarritoInfo.appendChild(parrafoCarritoPrecio);
    divCarritoInfo.appendChild(divControl);

    let buttonCarrito = createNode("button", "✕", "", "", [
      { class: "btn-remove" },
    ]);

    liCarrito.appendChild(imgCarrito);
    liCarrito.appendChild(divCarritoInfo);
    liCarrito.appendChild(buttonCarrito);

    listaCarrito.appendChild(liCarrito);
  });

  return articleTarjeta;
}
