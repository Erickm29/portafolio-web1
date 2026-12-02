/* =========================================================
   Tame Impala · JavaScript propio
   (Bootstrap 5.3.8 se carga aparte con bootstrap.bundle.min.js)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

  // 1) Año actual en el pie de página
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  // 2) Navbar: se oscurece al hacer scroll
  const nav = document.querySelector(".nav-psico");
  const alScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", alScroll, { passive: true });
  alScroll();

  // 3) Navbar: marca el enlace de la sección visible
  const enlaces = document.querySelectorAll(".nav-psico .nav-link");
  const secciones = [...enlaces]
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const observadorNav = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        enlaces.forEach(a =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
        );
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secciones.forEach(s => observadorNav.observe(s));

  // 4) Cierra el menú móvil al elegir una opción
  const menu = document.getElementById("menuPrincipal");
  enlaces.forEach(a => a.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  }));

  // 5) Aparición suave de elementos al hacer scroll
  const objetivos = document.querySelectorAll(".card-psico, .form-psico, .marco-carousel, .tarjeta-datos");
  objetivos.forEach(el => el.classList.add("revelar"));
  const observadorRevelar = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  objetivos.forEach(el => observadorRevelar.observe(el));

  // 6) Si una imagen de internet no carga, queda el degradado de fondo (definido en CSS)
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => { img.style.opacity = "0.25"; });
  });

  // 7) Formulario de contacto con validación de Bootstrap
  const form = document.getElementById("formContacto");
  const alerta = document.getElementById("alertaEnvio");

  form.addEventListener("submit", evento => {
    evento.preventDefault();
    evento.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const cancion = document.getElementById("cancion").value;

    alerta.textContent = `¡Gracias, ${nombre}! Recibimos tu mensaje. ` +
                         `Esperamos que "${cancion}" siga sonando en tu cabeza.`;
    alerta.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
    alerta.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
