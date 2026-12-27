/**
 * Nuestro Cine MX — JavaScript maestro interactivo
 * Controla:
 * 1. Toast oscuro con acento #FED530
 * 2. Modal de búsqueda global de catálogo (tecla Escape + filtrado instantáneo)
 * 3. Filtros de catálogo por categoría/acceso (index.html)
 * 4. Reproductor simulado, Mi lista, calificación con estrellas y reseñas (reproduccion.html)
 * 5. Conmutador Iniciar sesión / Registro y validación (acceso.html)
 * 6. Tabs de Perfil + copiado de tokens de color (perfil.html)
 */

(function () {
  "use strict";

  const CATALOGO = [
    { titulo: "El último romántico", director: "Natalia García Agraz", actores: ["Raúl Briones", "Mariana Ríos"], tipo: "suscripcion", genero: "Romance", url: "reproduccion.html" },
    { titulo: "Días borrosos", director: "Marie Benito", actores: ["Sophie Alexander-Katz", "Enrique Arreola"], tipo: "renta", genero: "Drama", url: "reproduccion.html" },
    { titulo: "Ciudad de ciegos", director: "Alberto Cortés", actores: ["Arcelia Ramírez", "Gabriela Roel"], tipo: "suscripcion", genero: "Drama", url: "reproduccion.html" },
    { titulo: "El lugar más pequeño", director: "Tatiana Huezo", actores: ["Documental"], tipo: "renta", genero: "Documental", url: "reproduccion.html" },
    { titulo: "Cerulia (LSM)", director: "Sofía Carrillo", actores: ["Animación LSM"], tipo: "gratis", genero: "Animación", url: "reproduccion.html" },
    { titulo: "Los insólitos peces gato", director: "Claudia Sainte-Luce", actores: ["Ximena Ayala", "Lisa Owen"], tipo: "suscripcion", genero: "Drama", url: "reproduccion.html" },
    { titulo: "Tóxico", director: "Saulė Bliuvaitė", actores: ["Vesta Matulytė"], tipo: "suscripcion", genero: "Festivales", url: "reproduccion.html" },
    { titulo: "DOQUMENTA 2026", director: "Selección Oficial", actores: ["Muestra Nacional"], tipo: "gratis", genero: "Documental", url: "festivales.html" }
  ];

  /* ------------------------------------------------------------------------
   * 1. Toast cinematográfico
   * ------------------------------------------------------------------------ */
  function mostrarToast(mensaje) {
    document.querySelectorAll(".nc-toast").forEach((el) => el.remove());
    const toast = document.createElement("div");
    toast.className = "nc-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.textContent = mensaje;
    document.body.appendChild(toast);
    window.setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 3600);
  }

  window.NC_DEMO = { mostrarToast };

  /* ------------------------------------------------------------------------
   * 2. Modal de búsqueda global
   * ------------------------------------------------------------------------ */
  function initBusquedaGlobal() {
    const btnAbrir = document.getElementById("btn-abrir-busqueda");
    const modal = document.getElementById("modal-busqueda");
    const btnCerrar = document.getElementById("btn-cerrar-busqueda");
    const input = document.getElementById("input-busqueda-global");
    const resultados = document.getElementById("lista-busqueda-global");

    if (!btnAbrir || !modal || !input || !resultados) return;

    function badgeHtml(tipo) {
      if (tipo === "gratis") return '<span class="nc-badge nc-badge--gratis">GRATIS</span>';
      if (tipo === "renta") return '<span class="nc-badge nc-badge--renta">RENTA</span>';
      return '<span class="nc-badge nc-badge--suscripcion">SUSCRIPCIÓN</span>';
    }

    function render(q) {
      const term = q.trim().toLowerCase();
      const titulos = term
        ? CATALOGO.filter((m) => m.titulo.toLowerCase().includes(term) || m.genero.toLowerCase().includes(term))
        : CATALOGO.slice(0, 4);
      const directores = term
        ? [...new Set(CATALOGO.filter((m) => m.director.toLowerCase().includes(term)).map((m) => m.director))]
        : [];
      const actores = term
        ? [...new Set(CATALOGO.flatMap((m) => m.actores || []).filter((a) => a.toLowerCase().includes(term)))]
        : [];

      if (!titulos.length && !directores.length && !actores.length) {
        resultados.innerHTML = `<p style="color:var(--nc-text-muted);margin:12px 0 0;">Sin resultados para "${q}".</p>`;
        return;
      }

      let html = "";
      if (titulos.length) {
        html += '<p class="nc-search-group__title">Títulos</p>';
        html += titulos
          .map(
            (m) => `
          <a href="${m.url}" style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:8px;background:var(--nc-bg-input);color:var(--nc-text-primary);text-decoration:none;margin-top:6px;">
            <span><strong>${m.titulo}</strong><br><small style="color:var(--nc-text-muted);">${m.director} · ${m.genero}</small></span>
            ${badgeHtml(m.tipo)}
          </a>`
          )
          .join("");
      }
      if (directores.length) {
        html += '<p class="nc-search-group__title">Directores</p>';
        html += directores
          .map(
            (d) => `<a href="catalogo.html" style="display:block;padding:9px 14px;border-radius:8px;background:var(--nc-bg-input);color:var(--nc-accent-yellow);font-weight:700;text-decoration:none;margin-top:6px;">${d}</a>`
          )
          .join("");
      }
      if (actores.length) {
        html += '<p class="nc-search-group__title">Actores / Reparto</p>';
        html += actores
          .map(
            (a) => `<a href="reproduccion.html#titulo-reparto" style="display:block;padding:9px 14px;border-radius:8px;background:var(--nc-bg-input);color:var(--nc-text-secondary);font-weight:600;text-decoration:none;margin-top:6px;">${a}</a>`
          )
          .join("");
      }
      resultados.innerHTML = html;
    }

    function abrir() {
      modal.hidden = false;
      render("");
      input.value = "";
      input.focus();
    }

    function cerrar() {
      modal.hidden = true;
      btnAbrir.focus();
    }

    btnAbrir.addEventListener("click", abrir);
    btnCerrar?.addEventListener("click", cerrar);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) cerrar();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) cerrar();
    });
    input.addEventListener("input", () => render(input.value));
  }

  /* ------------------------------------------------------------------------
   * 3. Filtros del catálogo (index.html)
   * ------------------------------------------------------------------------ */
  function initFiltrosCatalogo() {
    const botones = document.querySelectorAll(".nc-filter-pill[data-filtro]");
    const tarjetas = document.querySelectorAll(".nc-card[data-acceso]");
    const contador = document.getElementById("catalogo-contador");

    if (!botones.length || !tarjetas.length) return;

    botones.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filtro = btn.dataset.filtro;
        botones.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

        let visibles = 0;
        tarjetas.forEach((card) => {
          const coincide =
            filtro === "todos" ||
            card.dataset.acceso === filtro ||
            card.dataset.categoria === filtro;
          card.hidden = !coincide;
          if (coincide) visibles += 1;
        });

        if (contador) {
          contador.textContent = `${visibles} títulos disponibles`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 4. Interacciones de Vista de Reproducción (reproduccion.html)
   * ------------------------------------------------------------------------ */
  function initReproduccion() {
    const btnPlay = document.getElementById("btn-play-principal");
    const modalPlayer = document.getElementById("modal-player");
    const btnCerrarPlayer = document.getElementById("btn-cerrar-player");
    const btnLista = document.getElementById("btn-mi-lista");
    const btnDespues = document.getElementById("btn-ver-despues");
    const btnMeGusta = document.getElementById("btn-me-gusta");
    const btnCompartir = document.getElementById("btn-compartir");
    const estrellas = document.querySelectorAll(".nc-star-btn");
    const formResena = document.getElementById("form-resena");
    const listaResenas = document.getElementById("lista-resenas");

    let calificacionActual = 5;

    btnPlay?.addEventListener("click", () => {
      if (modalPlayer) modalPlayer.hidden = false;
    });
    btnCerrarPlayer?.addEventListener("click", () => {
      if (modalPlayer) modalPlayer.hidden = true;
    });
    modalPlayer?.addEventListener("click", (e) => {
      if (e.target === modalPlayer) modalPlayer.hidden = true;
    });

    function wireToggle(btn, msgOn, msgOff) {
      btn?.addEventListener("click", () => {
        const activo = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", String(!activo));
        mostrarToast(!activo ? msgOn : msgOff);
      });
    }
    wireToggle(btnLista, "Agregada a Mis listas.", "Eliminada de Mis listas.");
    wireToggle(btnDespues, "Guardada en Ver después.", "Quitada de Ver después.");
    wireToggle(btnMeGusta, "Marcada con Me gusta.", "Se quitó Me gusta.");

    btnCompartir?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        mostrarToast("Enlace copiado al portapapeles.");
      } catch {
        mostrarToast("Enlace listo para compartir.");
      }
    });

    estrellas.forEach((btn) => {
      btn.addEventListener("click", () => {
        calificacionActual = Number(btn.dataset.star || 5);
        estrellas.forEach((s) => {
          s.classList.toggle("is-active", Number(s.dataset.star) <= calificacionActual);
        });
      });
    });

    formResena?.addEventListener("submit", (e) => {
      e.preventDefault();
      const textarea = document.getElementById("input-resena");
      const texto = textarea?.value.trim();
      if (!texto) {
        mostrarToast("Escribe un comentario antes de publicar.");
        textarea?.focus();
        return;
      }

      const estrellasStr = "★".repeat(calificacionActual) + "☆".repeat(5 - calificacionActual);
      const fecha = new Date().toLocaleDateString("es-MX");
      const card = document.createElement("article");
      card.className = "nc-review-card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-family:var(--nc-font-meta);font-size:18px;">Usuario</strong>
          <span class="nc-stars" aria-label="${calificacionActual} de 5 estrellas">${estrellasStr}</span>
        </div>
        <p style="font-family:var(--nc-font-meta);font-size:14px;color:var(--nc-text-muted);margin:0 0 10px;">${fecha}</p>
        <p style="margin:0;color:var(--nc-text-secondary);line-height:1.6;"></p>
      `;
      card.querySelector("p:last-child").textContent = texto;
      listaResenas?.prepend(card);
      textarea.value = "";
      mostrarToast("Reseña publicada correctamente.");
    });
  }

  /* ------------------------------------------------------------------------
   * 5. Acceso: Iniciar sesión / Registro (acceso.html)
   * ------------------------------------------------------------------------ */
  function initAcceso() {
    const form = document.getElementById("form-nc-auth");
    const btnModoLogin = document.getElementById("btn-modo-login");
    const btnModoRegistro = document.getElementById("btn-modo-registro");
    const campoNombre = document.getElementById("campo-nombre-registro");
    const titulo = document.getElementById("titulo-auth");
    const btnSubmit = document.getElementById("btn-submit-nc-auth");

    if (!form) return;

    function setModo(esRegistro) {
      if (campoNombre) campoNombre.hidden = !esRegistro;
      if (titulo) titulo.textContent = esRegistro ? "Crear cuenta en Nuestro Cine MX" : "Iniciar sesión";
      if (btnSubmit) btnSubmit.textContent = esRegistro ? "Regístrate" : "Entrar";
      btnModoLogin?.setAttribute("aria-pressed", String(!esRegistro));
      btnModoRegistro?.setAttribute("aria-pressed", String(esRegistro));
    }

    btnModoLogin?.addEventListener("click", () => setModo(false));
    btnModoRegistro?.addEventListener("click", () => setModo(true));

    // Pre-llenado desde bienvenida.html (?email=...&modo=registro)
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get("email");
    const modoParam = params.get("modo");
    if (modoParam === "registro") setModo(true);
    if (emailParam) {
      const inputCorreo = document.getElementById("auth-correo");
      if (inputCorreo) inputCorreo.value = emailParam;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const correo = document.getElementById("auth-correo")?.value.trim();
      const pass = document.getElementById("auth-password")?.value.trim();
      const terminos = document.getElementById("auth-terminos");
      const esRegistro = btnModoRegistro?.getAttribute("aria-pressed") === "true";
      if (!correo || !pass) {
        mostrarToast("Completa tu correo y contraseña para continuar.");
        return;
      }
      if (esRegistro && terminos && !terminos.checked) {
        mostrarToast("Acepta los Términos y el Aviso de Privacidad para registrarte.");
        terminos.focus();
        return;
      }
      mostrarToast(`Bienvenido a Nuestro Cine MX (${correo}).`);
    });

    // Toggle Mostrar / Ocultar contraseña
    document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;
        const mostrar = input.type === "password";
        input.type = mostrar ? "text" : "password";
        btn.textContent = mostrar ? "Ocultar" : "Mostrar";
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 6. Perfil: Tabs + copiado de tokens de color (perfil.html)
   * ------------------------------------------------------------------------ */
  function initPerfilYTokens() {
    const tabs = document.querySelectorAll(".nc-tab[data-tab]");
    const panels = document.querySelectorAll(".nc-tab-panel[data-panel]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        panels.forEach((p) => {
          p.hidden = p.dataset.panel !== target;
        });
      });
    });

    document.querySelectorAll(".nc-swatch[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          mostrarToast(`Token copiado: ${val}`);
        } catch {
          mostrarToast(`Token: ${val}`);
        }
      });
    });

    document.querySelectorAll("[data-plan-cta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mostrarToast(`Plan seleccionado: ${btn.dataset.planCta}.`);
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 7. Landing Pública (bienvenida.html): Email CTA, Tendencias y FAQ
   * ------------------------------------------------------------------------ */
  function initLandingPublica() {
    // Formularios inline de captura de correo
    document.querySelectorAll(".nc-email-cta").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input[type='email']");
        const email = input?.value.trim() || "";
        if (!email || !email.includes("@")) {
          mostrarToast("Ingresa un correo electrónico válido para comenzar.");
          input?.focus();
          return;
        }
        window.location.href = `acceso.html?modo=registro&email=${encodeURIComponent(email)}`;
      });
    });

    // Carrusel de tendencias con botones anterior / siguiente
    const track = document.getElementById("trending-track");
    const btnPrev = document.getElementById("trending-prev");
    const btnNext = document.getElementById("trending-next");
    btnPrev?.addEventListener("click", () => track?.scrollBy({ left: -300, behavior: "smooth" }));
    btnNext?.addEventListener("click", () => track?.scrollBy({ left: 300, behavior: "smooth" }));

    // Modal de vista rápida al hacer clic en una tarjeta de tendencia
    const modalPreview = document.getElementById("modal-trending-preview");
    const btnCerrarPreview = document.getElementById("btn-cerrar-trending");
    document.querySelectorAll(".nc-trending-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (!modalPreview) return;
        const titulo = document.getElementById("preview-titulo");
        const meta = document.getElementById("preview-meta");
        const sinopsis = document.getElementById("preview-sinopsis");
        const badge = document.getElementById("preview-badge");
        if (titulo) titulo.textContent = card.dataset.titulo || "";
        if (meta) meta.textContent = card.dataset.meta || "";
        if (sinopsis) sinopsis.textContent = card.dataset.sinopsis || "";
        if (badge) {
          const esRenta = card.dataset.acceso === "renta";
          badge.className = `nc-badge ${esRenta ? "nc-badge--renta" : "nc-badge--suscripcion"}`;
          badge.textContent = esRenta ? "RENTA" : "SUSCRIPCIÓN";
        }
        modalPreview.hidden = false;
      });
    });
    btnCerrarPreview?.addEventListener("click", () => {
      if (modalPreview) modalPreview.hidden = true;
    });
    modalPreview?.addEventListener("click", (e) => {
      if (e.target === modalPreview) modalPreview.hidden = true;
    });

    // Acordeón FAQ accesible
    document.querySelectorAll(".nc-accordion__trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });

    // Selector de idioma demostrativo
    document.querySelectorAll(".nc-lang-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        mostrarToast(`Idioma seleccionado: ${sel.options[sel.selectedIndex].text}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 8. Catálogo Avanzado (catalogo.html) + Modal Canjear Código
   * ------------------------------------------------------------------------ */
  function initCatalogoAvanzado() {
    const grid = document.getElementById("catalogo-grid");
    if (!grid) return;

    const selGenero = document.getElementById("cat-genero");
    const selAcceso = document.getElementById("cat-acceso");
    const selFormato = document.getElementById("cat-formato");
    const selOrden = document.getElementById("cat-orden");
    const checkLsm = document.getElementById("cat-lsm");
    const chipsBox = document.getElementById("cat-chips");
    const contador = document.getElementById("cat-contador");
    const cards = Array.from(grid.querySelectorAll(".nc-card"));

    // Soporte de query params (?genero=Drama&acceso=gratis)
    const params = new URLSearchParams(window.location.search);
    if (params.get("genero") && selGenero) selGenero.value = params.get("genero");
    if (params.get("acceso") && selAcceso) selAcceso.value = params.get("acceso");

    function aplicar() {
      const g = selGenero?.value || "todos";
      const a = selAcceso?.value || "todos";
      const f = selFormato?.value || "todos";
      const lsm = Boolean(checkLsm?.checked);
      const ord = selOrden?.value || "recientes";

      const sorted = [...cards].sort((c1, c2) => {
        if (ord === "recientes") return Number(c2.dataset.anio) - Number(c1.dataset.anio);
        if (ord === "antiguos") return Number(c1.dataset.anio) - Number(c2.dataset.anio);
        if (ord === "az") return c1.dataset.titulo.localeCompare(c2.dataset.titulo, "es");
        return c2.dataset.titulo.localeCompare(c1.dataset.titulo, "es");
      });
      sorted.forEach((c) => grid.appendChild(c));

      let visibles = 0;
      sorted.forEach((c) => {
        const ok =
          (g === "todos" || c.dataset.genero === g) &&
          (a === "todos" || c.dataset.acceso === a) &&
          (f === "todos" || c.dataset.formato === f) &&
          (!lsm || c.dataset.lsm === "true");
        c.hidden = !ok;
        if (ok) visibles += 1;
      });

      if (contador) contador.textContent = `Mostrando ${visibles} de ${cards.length} títulos`;

      if (chipsBox) {
        const chips = [];
        if (g !== "todos") chips.push({ k: "genero", label: `Género: ${g}` });
        if (a !== "todos") chips.push({ k: "acceso", label: `Acceso: ${a.toUpperCase()}` });
        if (f !== "todos") chips.push({ k: "formato", label: `Formato: ${f}` });
        if (lsm) chips.push({ k: "lsm", label: "Solo LSM" });

        if (!chips.length) {
          chipsBox.innerHTML = "";
        } else {
          chipsBox.innerHTML =
            '<button type="button" id="btn-borrar-filtros" class="nc-btn nc-btn--primario" style="min-height:32px;padding:0 14px;font-size:13px;">Borrar todos</button>' +
            chips
              .map(
                (ch) => `<button type="button" class="nc-active-chip" data-clear="${ch.k}">${ch.label} <span aria-hidden="true">×</span></button>`
              )
              .join("");

          document.getElementById("btn-borrar-filtros")?.addEventListener("click", () => {
            if (selGenero) selGenero.value = "todos";
            if (selAcceso) selAcceso.value = "todos";
            if (selFormato) selFormato.value = "todos";
            if (checkLsm) checkLsm.checked = false;
            aplicar();
          });

          chipsBox.querySelectorAll("[data-clear]").forEach((b) => {
            b.addEventListener("click", () => {
              const k = b.dataset.clear;
              if (k === "genero" && selGenero) selGenero.value = "todos";
              if (k === "acceso" && selAcceso) selAcceso.value = "todos";
              if (k === "formato" && selFormato) selFormato.value = "todos";
              if (k === "lsm" && checkLsm) checkLsm.checked = false;
              aplicar();
            });
          });
        }
      }
    }

    [selGenero, selAcceso, selFormato, selOrden, checkLsm].forEach((el) =>
      el?.addEventListener("change", aplicar)
    );
    aplicar();
  }

  function initCanjearCodigo() {
    const btnAbrir = document.getElementById("btn-abrir-canjear");
    const modal = document.getElementById("modal-canjear");
    const btnCerrar = document.getElementById("btn-cerrar-canjear");
    const form = document.getElementById("form-canjear");
    if (!modal) return;

    btnAbrir?.addEventListener("click", () => {
      modal.hidden = false;
      document.getElementById("input-codigo-promo")?.focus();
    });
    btnCerrar?.addEventListener("click", () => {
      modal.hidden = true;
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("input-codigo-promo");
      const val = input?.value.trim().toUpperCase();
      if (!val || val.length < 4) {
        mostrarToast("Ingresa un código promocional válido (mín. 4 caracteres).");
        return;
      }
      modal.hidden = true;
      input.value = "";
      mostrarToast(`Código ${val} aplicado correctamente a tu cuenta.`);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initBusquedaGlobal();
    initFiltrosCatalogo();
    initReproduccion();
    initAcceso();
    initPerfilYTokens();
    initLandingPublica();
    initCatalogoAvanzado();
    initCanjearCodigo();
  });
})();
