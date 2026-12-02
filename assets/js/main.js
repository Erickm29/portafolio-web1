/* ==========================================================
   Portafolio Web 1 · Interacciones
   - Fondo de partículas conectadas (canvas)
   - Efecto de escritura (typing) en el título
   - Tarjetas 3D que siguen al mouse
   - Aparición al hacer scroll
   - Filtro de actividades por unidad
   - Contadores animados
   ========================================================== */
(function () {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Partículas ---------- */
  const canvas = document.getElementById("particles");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    const colors = ["#39ff88", "#00e676", "#1de9b6", "#b6ff3b"];
    const mouse = { x: null, y: null };
    let w, h, particles = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(110, Math.floor((w * h) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 2 + 0.8,
        c: colors[Math.floor(Math.random() * colors.length)]
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Repulsión suave del mouse
        if (mouse.x !== null) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = 8;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(57,255,136," + (0.18 * (1 - dist / 130)) + ")";
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener("mouseout", () => { mouse.x = mouse.y = null; });
    resize();
    draw();
  }

  /* ---------- Efecto de escritura ---------- */
  document.querySelectorAll("[data-typing]").forEach(el => {
    const phrases = JSON.parse(el.getAttribute("data-typing"));
    const textEl = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    cursor.innerHTML = "&nbsp;";
    el.textContent = "";
    el.append(textEl, cursor);
    if (reduceMotion) { textEl.textContent = phrases[0]; return; }

    let p = 0, i = 0, deleting = false;
    (function tick() {
      const word = phrases[p];
      textEl.textContent = word.slice(0, i);
      if (!deleting && i < word.length) { i++; setTimeout(tick, 65); }
      else if (!deleting) { deleting = true; setTimeout(tick, 1800); }
      else if (i > 0) { i--; setTimeout(tick, 30); }
      else { deleting = false; p = (p + 1) % phrases.length; setTimeout(tick, 400); }
    })();
  });

  /* ---------- Tarjetas 3D ---------- */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".card-3d").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform = "rotateY(" + ((x - 0.5) * 16) + "deg) rotateX(" + ((0.5 - y) * 16) + "deg) translateZ(10px)";
        card.style.setProperty("--gx", (x * 100) + "%");
        card.style.setProperty("--gy", (y * 100) + "%");
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  /* ---------- Contadores ---------- */
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    if (reduceMotion) { el.textContent = target; return; }
    let n = 0;
    const step = Math.max(1, Math.round(target / 40));
    const t = setInterval(() => {
      n = Math.min(target, n + step);
      el.textContent = n;
      if (n >= target) clearInterval(t);
    }, 35);
  });

  /* ---------- Filtro por unidad ---------- */
  const filterBtns = document.querySelectorAll(".btn-filter");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.getAttribute("data-filter");
      document.querySelectorAll(".activity-item").forEach(item => {
        const show = f === "all" || item.getAttribute("data-unit") === f;
        item.classList.toggle("hide", !show);
      });
      document.querySelectorAll(".month-label").forEach(lbl => {
        const month = lbl.getAttribute("data-month");
        const anyVisible = document.querySelector('.activity-item[data-month="' + month + '"]:not(.hide)');
        lbl.style.display = anyVisible ? "" : "none";
      });
    });
  });

  /* ---------- Año en el footer ---------- */
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
})();
