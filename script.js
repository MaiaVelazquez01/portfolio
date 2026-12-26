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
