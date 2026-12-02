// El script va al final del body: el HTML ya existe cuando corre.

function mostrarRegistro(llamada, explicacion) {
  document.getElementById("registro-metodo").textContent = llamada;
  document.getElementById("registro-detalle").textContent = explicacion;
}

function limpiarMarcas() {
  document.getElementById("titulo-principal").classList.remove("resaltado");

  const tarjetas = document.getElementsByClassName("animal");
  for (let i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove("marcada");
  }

  const rasgos = document.getElementsByTagName("li");
  for (let i = 0; i < rasgos.length; i++) {
    rasgos[i].classList.remove("marcada");
  }
}

function nombreDe(tarjeta) {
  return tarjeta.getElementsByTagName("h3")[0].textContent;
}

// Un id es único. getElementById devuelve ese elemento, o null.
function usarGetElementById() {
  limpiarMarcas();
  const titulo = document.getElementById("titulo-principal");

  if (titulo === null) {
    mostrarRegistro(
      'document.getElementById("titulo-principal")',
      "No encontró nada. El resultado es null."
    );
    return;
  }

  titulo.classList.add("resaltado");
  mostrarRegistro(
    'document.getElementById("titulo-principal")',
    "Un solo elemento: «" + titulo.textContent + "».\n" +
    "Si el id no existiera, devolvería null."
  );
}

// La clase se puede repetir. La colección está viva y trae todas las fichas.
function usarGetElementsByClassName() {
  limpiarMarcas();
  const tarjetas = document.getElementsByClassName("animal");
  const nombres = [];

  for (let i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.add("marcada");
    nombres.push(nombreDe(tarjetas[i]));
  }

  mostrarRegistro(
    'document.getElementsByClassName("animal")',
    tarjetas.length + " animales: " + nombres.join(", ") + ".\n" +
    "Es una HTMLCollection: si aparece otra ficha con esa clase, entra sola."
  );
}

// Busca por el nombre de la etiqueta, sin usar id ni clase.
function usarGetElementsByTagName() {
  limpiarMarcas();
  const rasgos = document.getElementsByTagName("li");

  for (let i = 0; i < rasgos.length; i++) {
    rasgos[i].classList.add("marcada");
  }

  mostrarRegistro(
    'document.getElementsByTagName("li")',
    rasgos.length + " etiquetas <li>, los rasgos de las fichas.\n" +
    "También es una colección en vivo. En esta página no hay otros <li>."
  );
}

// Los radios del mismo grupo comparten name. Solo uno tiene checked.
function usarGetElementsByName() {
  limpiarMarcas();
  const radios = document.getElementsByName("grupo");
  const busqueda = document.getElementsByName("consulta");
  let grupo = "todos";

  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      grupo = radios[i].value;
    }
  }

  const texto = busqueda[0].value.trim().toLowerCase();
  const tarjetas = document.getElementsByClassName("animal");
  const coinciden = [];

  for (let i = 0; i < tarjetas.length; i++) {
    const tarjeta = tarjetas[i];
    const mismoGrupo = grupo === "todos" ||
      tarjeta.getAttribute("data-grupo") === grupo;
    const mismoTexto = texto === "" ||
      tarjeta.textContent.toLowerCase().includes(texto);
    const visible = mismoGrupo && mismoTexto;

    tarjeta.hidden = !visible;
    if (visible) {
      tarjeta.classList.add("marcada");
      coinciden.push(nombreDe(tarjeta));
    }
  }

  let detalle = "Ningún animal coincide.";
  if (coinciden.length === 1) {
    detalle = "Coincide 1 animal: " + coinciden[0] + ".";
  } else if (coinciden.length > 1) {
    detalle = "Coinciden " + coinciden.length +
      " animales: " + coinciden.join(", ") + ".";
  }

  mostrarRegistro(
    'document.getElementsByName("grupo")',
    radios.length + " radios. Elegido: " + grupo + ".\n" +
    "Búsqueda: " + (texto || "(vacía)") + ".\n" +
    detalle
  );
}

// querySelector usa un selector CSS y se queda con el primero.
function usarQuerySelector() {
  const primero = document.querySelector(".animal:not([hidden])");

  if (primero === null) {
    mostrarRegistro(
      'document.querySelector(".animal:not([hidden])")',
      "No hay animales visibles. El resultado es null."
    );
    return;
  }

  limpiarMarcas();
  primero.classList.add("marcada");
  mostrarRegistro(
    'document.querySelector(".animal:not([hidden])")',
    "Solo el primero visible: " + nombreDe(primero) + ".\n" +
    "querySelector no devuelve la lista completa."
  );
}

// querySelectorAll devuelve una NodeList estática, no una colección viva.
function usarQuerySelectorAll() {
  const visibles = document.querySelectorAll(".animal:not([hidden])");
  const nombres = [];

  limpiarMarcas();
  for (let i = 0; i < visibles.length; i++) {
    visibles[i].classList.add("marcada");
    nombres.push(nombreDe(visibles[i]));
  }

  mostrarRegistro(
    'document.querySelectorAll(".animal:not([hidden])")',
    visibles.length + " visibles: " + (nombres.join(", ") || "ninguno") + ".\n" +
    "La lista es estática: una foto de lo que había en ese momento."
  );
}

function restaurarCatalogo() {
  const tarjetas = document.getElementsByClassName("animal");
  for (let i = 0; i < tarjetas.length; i++) {
    tarjetas[i].hidden = false;
  }

  const radios = document.getElementsByName("grupo");
  radios[0].checked = true;
  document.getElementsByName("consulta")[0].value = "";
  limpiarMarcas();
  mostrarRegistro(
    "Catálogo restaurado",
    "Se ven otra vez los " + tarjetas.length + " animales."
  );
}

function prepararPagina() {
  const tarjetas = document.getElementsByClassName("animal");
  document.getElementById("conteo-animales").textContent =
    tarjetas.length + " animales acuáticos";
}

document.getElementById("btn-id").addEventListener(
  "click",
  usarGetElementById
);
document.getElementById("btn-clase").addEventListener(
  "click",
  usarGetElementsByClassName
);
document.getElementById("btn-etiqueta").addEventListener(
  "click",
  usarGetElementsByTagName
);
document.getElementById("btn-query").addEventListener(
  "click",
  usarQuerySelector
);
document.getElementById("btn-query-all").addEventListener(
  "click",
  usarQuerySelectorAll
);
document.getElementById("btn-limpiar").addEventListener(
  "click",
  restaurarCatalogo
);

document.getElementById("form-filtro").addEventListener("submit", function (evento) {
  evento.preventDefault();
  usarGetElementsByName();
});

prepararPagina();
