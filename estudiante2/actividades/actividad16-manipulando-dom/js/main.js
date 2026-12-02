/* =====================================================
   main.js - Manipulación del DOM con JavaScript
   Cada sección está numerada para ubicarla fácilmente.
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {   // EVENTO 1: DOMContentLoaded

  /* ---------- Código común a todas las páginas ---------- */
  document.getElementById("anio").textContent = new Date().getFullYear();

  /* =====================================================
     3. AGREGAR / QUITAR CLASES (classList) + 2. ESTILOS
     Modo oscuro: toggle de clase en el body
     ===================================================== */
  const btnTema = document.getElementById("btnTema");
  if (localStorage.getItem("tema") === "oscuro") document.body.classList.add("modo-oscuro");
  btnTema.addEventListener("click", function () {              // EVENTO: click
    document.body.classList.toggle("modo-oscuro");
    const oscuro = document.body.classList.contains("modo-oscuro");
    btnTema.innerHTML = oscuro ? '<i class="bi bi-sun"></i> Modo claro' : '<i class="bi bi-moon-stars"></i> Modo oscuro';
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
  });

  /* =====================================================
     ELIMINAR ELEMENTOS (delegación de eventos)
     remove() elimina el elemento del DOM
     ===================================================== */
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-eliminar")) {
      e.target.closest(".elemento-eliminable").remove();
    }
    if (e.target.classList.contains("btn-eliminar-fila")) {
      e.target.closest("tr").remove();
    }
  });

  /* =====================================================
     PÁGINA index.html
     ===================================================== */
  const btnCambiarTexto = document.getElementById("btnCambiarTexto");
  if (btnCambiarTexto) {

    /* ---------- 1. CAMBIAR EL CONTENIDO ---------- */
    let alternado = false;
    btnCambiarTexto.addEventListener("click", function () {
      const profesion = document.getElementById("profesion");
      const descripcion = document.getElementById("descripcionCorta");
      alternado = !alternado;
      if (alternado) {
        profesion.textContent = "Analista de Ciberseguridad y Pentester";                       // textContent
        descripcion.innerHTML = "Me dedico a proteger <strong>sistemas y datos</strong> de ciberataques."; // innerHTML
      } else {
        profesion.textContent = "Ingeniera en Sistemas Informáticos | Especialista en Ciberseguridad";
        descripcion.innerHTML = "Protejo sistemas y datos: me apasiona encontrar vulnerabilidades antes que los atacantes.";
      }
    });

    /* ---------- 2. MODIFICAR ESTILOS CSS (propiedad style) ---------- */
    let tamano = 20;
    const descripcionTexto = document.getElementById("descripcionCorta");
    document.getElementById("btnLetraMas").addEventListener("click", function () {
      tamano += 2;
      descripcionTexto.style.fontSize = tamano + "px";
      descripcionTexto.style.color = "#0d6efd";
    });
    document.getElementById("btnLetraMenos").addEventListener("click", function () {
      tamano -= 2;
      descripcionTexto.style.fontSize = tamano + "px";
      descripcionTexto.style.color = "#dc3545";
    });

    /* ---------- EVENTOS mouseover / mouseout sobre la foto ---------- */
    const foto = document.getElementById("fotoPerfil");
    foto.addEventListener("mouseover", function () {            // EVENTO: mouseover
      foto.style.borderColor = "#dc3545";
      foto.style.transform = "scale(1.05)";
    });
    foto.addEventListener("mouseout", function () {             // EVENTO: mouseout
      foto.style.borderColor = "#0d6efd";
      foto.style.transform = "scale(1)";
    });

    /* ---------- 4. CONSULTAR Y MODIFICAR ATRIBUTOS ---------- */
    const enlace = document.getElementById("enlaceLinkedin");
    document.getElementById("btnConsultarAttr").addEventListener("click", function () {
      document.getElementById("valorHref").textContent = enlace.getAttribute("href"); // getAttribute
      alert("El atributo title es: " + enlace.getAttribute("title"));
    });
    document.getElementById("btnModificarAttr").addEventListener("click", function () {
      enlace.setAttribute("href", "https://github.com/lizeth-santillan");   // setAttribute
      enlace.setAttribute("title", "Ahora voy a GitHub");
      enlace.textContent = "Ver mi GitHub";
      foto.setAttribute("alt", "Foto de perfil de Lizeth actualizada");
      document.getElementById("valorHref").textContent = enlace.getAttribute("href");
      if (enlace.hasAttribute("target")) enlace.removeAttribute("target"); // removeAttribute
    });
  }

  /* =====================================================
     PÁGINA perfil.html
     ===================================================== */
  const buscar = document.getElementById("buscarHabilidad");
  if (buscar) {

    /* ---------- EVENTO keyup / input: filtrar lista ---------- */
    buscar.addEventListener("keyup", function () {              // EVENTO: keyup
      const texto = buscar.value.toLowerCase();
      document.querySelectorAll("#listaHabilidades li").forEach(function (li) {
        if (li.textContent.toLowerCase().includes(texto)) li.classList.remove("oculto"); // quitar clase
        else li.classList.add("oculto");                                                  // agregar clase
      });
    });

    /* ---------- 2. ESTILOS: animar barras de progreso ---------- */
    document.getElementById("btnAnimarBarras").addEventListener("click", function () {
      document.querySelectorAll(".barra").forEach(function (barra) {
        barra.style.width = barra.getAttribute("data-nivel") + "%";   // atributo data-nivel
      });
    });

    /* ---------- 3. CLASES: resaltar tarjeta con toggle ---------- */
    document.getElementById("btnResaltar").addEventListener("click", function () {
      document.querySelector(".tarjeta").classList.toggle("destacado");
    });

    /* ---------- EVENTO mouseover en cada habilidad ---------- */
    document.querySelectorAll("#listaHabilidades li").forEach(function (li) {
      li.addEventListener("mouseover", function () { li.classList.add("active"); });
      li.addEventListener("mouseout", function () { li.classList.remove("active"); });
    });
  }

  /* =====================================================
     PÁGINA experiencia.html
     ===================================================== */
  const tabla = document.getElementById("tablaExperiencia");
  if (tabla) {

    /* ---------- 3. CLASES: seleccionar fila con click ---------- */
    tabla.querySelector("tbody").addEventListener("click", function (e) {
      const fila = e.target.closest("tr");
      if (fila && !e.target.classList.contains("btn-eliminar-fila")) {
        fila.classList.toggle("fila-seleccionada");
      }
    });

    /* ---------- 5. CREAR E INSERTAR ELEMENTOS ---------- */
    document.getElementById("btnAgregarExp").addEventListener("click", function () {
      const empresa = document.getElementById("expEmpresa").value.trim();
      const cargo = document.getElementById("expCargo").value.trim();
      const periodo = document.getElementById("expPeriodo").value.trim();
      if (empresa === "" || cargo === "" || periodo === "") {
        alert("Completa todos los campos");
        return;
      }
      const fila = document.createElement("tr");                  // createElement
      const datos = [empresa, cargo, periodo];
      datos.forEach(function (dato) {
        const celda = document.createElement("td");
        celda.textContent = dato;
        fila.appendChild(celda);                                  // appendChild
      });
      const celdaBtn = document.createElement("td");
      const boton = document.createElement("button");
      boton.className = "btn btn-sm btn-danger btn-eliminar-fila";
      boton.textContent = "Eliminar";
      celdaBtn.appendChild(boton);
      fila.appendChild(celdaBtn);
      tabla.querySelector("tbody").appendChild(fila);             // insertar en el DOM
      document.getElementById("expEmpresa").value = "";
      document.getElementById("expCargo").value = "";
      document.getElementById("expPeriodo").value = "";
    });
  }

  /* =====================================================
     PÁGINA formacion.html
     ===================================================== */
  const filtro = document.getElementById("filtroFormacion");
  if (filtro) {
    /* ---------- EVENTO change: filtrar con data-tipo ---------- */
    filtro.addEventListener("change", function () {             // EVENTO: change
      const tipo = filtro.value;
      document.querySelectorAll(".item-formacion").forEach(function (item) {
        if (tipo === "todos" || item.getAttribute("data-tipo") === tipo) item.classList.remove("oculto");
        else item.classList.add("oculto");
      });
    });
  }

  /* =====================================================
     PÁGINA proyectos.html
     ===================================================== */
  const contProyectos = document.getElementById("contenedorProyectos");
  if (contProyectos) {

    /* ---------- EVENTO mouseover / mouseout con classList ---------- */
    contProyectos.addEventListener("mouseover", function (e) {
      const tarjeta = e.target.closest(".tarjeta-proyecto");
      if (tarjeta) tarjeta.classList.add("sombra-fuerte");
    });
    contProyectos.addEventListener("mouseout", function (e) {
      const tarjeta = e.target.closest(".tarjeta-proyecto");
      if (tarjeta) tarjeta.classList.remove("sombra-fuerte");
    });

    /* ---------- 5. CREAR E INSERTAR UNA TARJETA ---------- */
    document.getElementById("formProyecto").addEventListener("submit", function (e) {   // EVENTO: submit
      e.preventDefault();
      const titulo = document.getElementById("proyTitulo").value;
      const descripcion = document.getElementById("proyDescripcion").value;

      const columna = document.createElement("div");
      columna.className = "col-md-4 elemento-eliminable";
      const tarjeta = document.createElement("div");
      tarjeta.className = "card h-100 tarjeta-proyecto";
      const img = document.createElement("img");
      img.setAttribute("src", "assets/imagen2.jpg");
      img.setAttribute("alt", titulo);
      img.className = "card-img-top";
      const cuerpo = document.createElement("div");
      cuerpo.className = "card-body";
      const h5 = document.createElement("h5");
      h5.className = "card-title";
      h5.textContent = titulo;
      const p = document.createElement("p");
      p.className = "card-text";
      p.textContent = descripcion;
      const btn = document.createElement("button");
      btn.className = "btn btn-sm btn-danger btn-eliminar";
      btn.textContent = "Eliminar";

      cuerpo.append(h5, p, btn);
      tarjeta.append(img, cuerpo);
      columna.appendChild(tarjeta);
      contProyectos.appendChild(columna);                         // insertar
      e.target.reset();
    });
  }

  /* =====================================================
     PÁGINA referencias.html
     ===================================================== */
  const formRef = document.getElementById("formReferencia");
  if (formRef) {
    /* ---------- 5. CREAR E INSERTAR UNA REFERENCIA ---------- */
    formRef.addEventListener("submit", function (e) {
      e.preventDefault();
      const bloque = document.createElement("blockquote");
      bloque.className = "blockquote border-start border-4 border-success ps-3 mb-4 elemento-eliminable";
      bloque.innerHTML =
        "<p>\"" + document.getElementById("refComentario").value + "\"</p>" +
        "<footer class=\"blockquote-footer\">" + document.getElementById("refNombre").value +
        " - <cite>" + document.getElementById("refEmpresa").value + "</cite> " +
        "<button class=\"btn btn-sm btn-danger ms-2 btn-eliminar\">Eliminar</button></footer>";
      document.getElementById("listaReferencias").appendChild(bloque);
      formRef.reset();
    });
  }
});
