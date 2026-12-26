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
