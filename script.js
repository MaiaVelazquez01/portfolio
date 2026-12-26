// Menú de celular
const encabezado = document.querySelector("header");
const botonMenu = document.querySelector(".boton-menu");
const linksEncabezado = document.querySelectorAll("header a");

function abrirMenu() {
  encabezado.classList.add("menu-abierto");
  botonMenu.setAttribute("aria-label", "Cerrar menú");
}

function cerrarMenu() {
  encabezado.classList.remove("menu-abierto");
  botonMenu.setAttribute("aria-label", "Abrir menú");
}

botonMenu.addEventListener("click", function () {
  if (encabezado.classList.contains("menu-abierto")) {
    cerrarMenu();
  } else {
    abrirMenu();
  }
});

linksEncabezado.forEach(function (link) {
  link.addEventListener("click", cerrarMenu);
});

// Barra bordó después del Hero
const hero = document.querySelector("#inicio");

function pintarBarra() {
  const finalDelHero = hero.getBoundingClientRect().bottom;

  if (finalDelHero <= encabezado.offsetHeight) {
    encabezado.classList.add("barra-bordo");
  } else {
    encabezado.classList.remove("barra-bordo");
  }
}

window.addEventListener("scroll", pintarBarra);
pintarBarra();

// Carrusel de Proyectos
const carruseles = document.querySelectorAll(".carrusel");

carruseles.forEach(function (carrusel) {
  const capturas = carrusel.querySelector(".capturas");
  const anterior = carrusel.querySelector(".anterior");
  const siguiente = carrusel.querySelector(".siguiente");
  const puntos = carrusel.querySelectorAll(".punto");
  const ultima = capturas.children.length - 1;

  function capturaActual() {
    return Math.round(capturas.scrollLeft / capturas.clientWidth);
  }

  function mostrar(numero) {
    capturas.scrollTo({ left: numero * capturas.clientWidth });
  }

  function marcarPunto() {
    puntos.forEach(function (punto) {
      punto.classList.remove("punto-activo");
    });

    puntos[capturaActual()].classList.add("punto-activo");
  }

  siguiente.addEventListener("click", function () {
    if (capturaActual() === ultima) {
      mostrar(0);
    } else {
      mostrar(capturaActual() + 1);
    }
  });

  anterior.addEventListener("click", function () {
    if (capturaActual() === 0) {
      mostrar(ultima);
    } else {
      mostrar(capturaActual() - 1);
    }
  });

  capturas.addEventListener("scroll", marcarPunto);
});

// Nombre letra por letra
const saludo = document.querySelector(".saludo");
const nombreGrande = document.querySelector(".nombre-grande");
const textoSaludo = saludo.textContent;
const textoNombre = nombreGrande.textContent;
const totalLetras = textoSaludo.length + textoNombre.length;
const conAnimaciones = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
let letras = 0;

function mostrarLetras(elemento, texto, cantidad) {
  const escritas = texto.slice(0, cantidad);
  const faltan = texto.slice(cantidad);
  elemento.innerHTML = escritas + '<span class="sin-escribir">' + faltan + "</span>";
}

function escribirNombre() {
  mostrarLetras(saludo, textoSaludo, letras);
  mostrarLetras(nombreGrande, textoNombre, Math.max(0, letras - textoSaludo.length));

  if (letras < totalLetras) {
    letras = letras + 1;
    setTimeout(escribirNombre, 95);
  }
}

if (conAnimaciones) {
  escribirNombre();
}

// Trazos de crayón
const trazos = document.querySelectorAll(".trazo");

function dibujarTrazos() {
  trazos.forEach(function (trazo) {
    const altura = trazo.getBoundingClientRect().top;

    if (altura < window.innerHeight * 0.58) {
      trazo.classList.add("trazo-dibujado");
    }
  });
}

window.addEventListener("scroll", dibujarTrazos);
dibujarTrazos();

// Tarjetas de Cómo trabajo
const tarjetas = document.querySelectorAll(".tarjeta");

function mostrarTarjetas() {
  tarjetas.forEach(function (tarjeta) {
    const altura = tarjeta.getBoundingClientRect().top;

    if (altura < window.innerHeight * 0.85) {
      tarjeta.classList.add("tarjeta-visible");
    }
  });
}

window.addEventListener("scroll", mostrarTarjetas);
mostrarTarjetas();
