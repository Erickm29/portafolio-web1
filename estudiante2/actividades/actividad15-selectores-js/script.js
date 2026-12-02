// =====================================================
// SELECTORES DE JAVASCRIPT - Sitio de Jujutsu Kaisen
// =====================================================

// Función auxiliar: muestra un mensaje en el recuadro de resultado
function mostrar(mensaje) {
  document.getElementById("resultado").textContent = mensaje;
}

// ===== 1. getElementById =====
// Devuelve UN solo elemento, el que tenga ese id.
document.getElementById("btnId").addEventListener("click", function () {
  const titulo = document.getElementById("titulo");
  const subtitulo = document.getElementById("subtitulo");
  titulo.textContent = "呪術廻戦";
  titulo.style.color = "#ffd24d";
  subtitulo.textContent = "¡Título modificado con getElementById!";
  mostrar("getElementById('titulo') y getElementById('subtitulo') cambiaron el texto del encabezado.");
});

// ===== 2. getElementsByClassName =====
// Devuelve una colección (HTMLCollection) con todos los elementos de esa clase.
document.getElementById("btnClase").addEventListener("click", function () {
  const tarjetas = document.getElementsByClassName("personaje");
  for (let i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.toggle("resaltado");
  }
  mostrar("getElementsByClassName('personaje') encontró " + tarjetas.length +
          " tarjetas y alternó la clase 'resaltado'.");
});

// ===== 3. getElementsByTagName =====
// Devuelve todos los elementos de una etiqueta (h3, p, img, etc.).
document.getElementById("btnTag").addEventListener("click", function () {
  const nombres = document.getElementsByTagName("h3");
  const articulos = document.getElementsByTagName("article");
  const lista = [];
  for (let i = 0; i < nombres.length; i++) {
    lista.push(nombres[i].textContent);
  }
  mostrar("getElementsByTagName('h3') encontró " + nombres.length + " nombres: " +
          lista.join(", ") + ". Etiquetas <article>: " + articulos.length + ".");
});

// ===== 4. getElementsByName =====
// Busca por el atributo name. Muy usado en formularios (radios, inputs).
document.getElementById("btnName").addEventListener("click", function () {
  const opciones = document.getElementsByName("grado");
  let elegido = "ninguno";
  for (let i = 0; i < opciones.length; i++) {
    if (opciones[i].checked) {
      elegido = opciones[i].value;
    }
  }
  const nombre = document.getElementsByName("hechicero")[0].value.trim() || "sin nombre";
  mostrar("getElementsByName -> Hechicero: " + nombre + " | Grado elegido: " + elegido);
});

// ===== 5. querySelector y querySelectorAll =====
// Usan selectores CSS. querySelector = el primero; querySelectorAll = todos.
document.getElementById("btnQuery").addEventListener("click", function () {
  const primero = document.querySelector(".personaje h3");
  const gradoUno = document.querySelectorAll('.personaje[data-grado="1"]');
  primero.style.color = "#ffd24d";
  mostrar("querySelector('.personaje h3') devolvió: " + primero.textContent +
          " | querySelectorAll de grado 1: " + gradoUno.length + " personajes.");
});

// ===== 6. Filtros con querySelectorAll =====
const botonesFiltro = document.querySelectorAll(".filtro");
botonesFiltro.forEach(function (boton) {
  boton.addEventListener("click", function () {
    document.querySelector(".filtro.activo").classList.remove("activo");
    boton.classList.add("activo");
    const grado = boton.dataset.filtro;
    document.querySelectorAll(".personaje").forEach(function (tarjeta) {
      const coincide = grado === "todos" || tarjeta.dataset.grado === grado;
      tarjeta.classList.toggle("oculto", !coincide);
    });
    actualizarContador();
  });
});

// ===== 7. Buscador con getElementsByName =====
const buscador = document.getElementsByName("buscar")[0];
buscador.addEventListener("input", function () {
  const texto = buscador.value.toLowerCase();
  const tarjetas = document.getElementsByClassName("personaje");
  for (let i = 0; i < tarjetas.length; i++) {
    const coincide = tarjetas[i].dataset.nombre.includes(texto);
    tarjetas[i].classList.toggle("oculto", !coincide);
  }
  actualizarContador();
});

// Cuenta las tarjetas visibles y actualiza el pie de página
function actualizarContador() {
  const visibles = document.querySelectorAll(".personaje:not(.oculto)").length;
  document.getElementById("contador").textContent = "Hechiceros mostrados: " + visibles;
}

// ===== 8. Reiniciar =====
document.getElementById("btnReset").addEventListener("click", function () {
  document.getElementById("titulo").textContent = "Jujutsu Kaisen";
  document.getElementById("titulo").style.color = "";
  document.getElementById("subtitulo").textContent = "Colegio de Hechicería de Tokio";
  document.querySelectorAll(".personaje").forEach(function (t) {
    t.classList.remove("resaltado", "oculto");
    t.querySelector("h3").style.color = "";
  });
  buscador.value = "";
  document.getElementsByName("hechicero")[0].value = "";
  document.getElementById("formulario").reset();
  document.querySelector(".filtro.activo").classList.remove("activo");
  document.querySelector('.filtro[data-filtro="todos"]').classList.add("activo");
  actualizarContador();
  mostrar("Presiona un botón para ver cómo trabaja cada selector.");
});
