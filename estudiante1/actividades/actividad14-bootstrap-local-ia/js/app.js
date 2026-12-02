const formulario = document.getElementById("formContacto");
const mensajeExito = document.getElementById("mensajeExito");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.classList.add("was-validated");
        mensajeExito.classList.add("d-none");
        return;
    }

    mensajeExito.classList.remove("d-none");
    formulario.reset();
    formulario.classList.remove("was-validated");
});

const enlacesMenu = document.querySelectorAll(".navbar-ng .nav-link");
const menu = document.getElementById("menuPrincipal");

enlacesMenu.forEach((enlace) => {
    enlace.addEventListener("click", () => {
        enlacesMenu.forEach((e) => e.classList.remove("active"));
        enlace.classList.add("active");
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});
