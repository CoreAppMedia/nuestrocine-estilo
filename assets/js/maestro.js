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
    { titulo: "El último romántico", director: "Natalia García Agraz", tipo: "suscripcion", genero: "Romance", url: "reproduccion.html" },
    { titulo: "Ciudad de ciegos", director: "Alberto Cortés", tipo: "suscripcion", genero: "Drama", url: "reproduccion.html" },
    { titulo: "El lugar más pequeño", director: "Tatiana Huezo", tipo: "renta", genero: "Documental", url: "reproduccion.html" },
    { titulo: "Los insólitos peces gato", director: "Claudia Sainte-Luce", tipo: "suscripcion", genero: "Drama", url: "reproduccion.html" },
    { titulo: "Goliat", director: "Muestra Nacional", tipo: "renta", genero: "Cortometraje", url: "reproduccion.html" },
    { titulo: "Tóxico", director: "Saulė Bliuvaitė", tipo: "suscripcion", genero: "Festivales", url: "reproduccion.html" },
    { titulo: "MUCIQ 2026 | Muestra Quintanarroense", director: "Selección Oficial", tipo: "suscripcion", genero: "Festivales", url: "reproduccion.html" },
    { titulo: "DOQUMENTA 2026", director: "Festival Internacional", tipo: "renta", genero: "Documental", url: "reproduccion.html" }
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

    function render(q) {
      const term = q.trim().toLowerCase();
      const matches = term
        ? CATALOGO.filter(
            (m) =>
              m.titulo.toLowerCase().includes(term) ||
              m.director.toLowerCase().includes(term) ||
              m.genero.toLowerCase().includes(term)
          )
        : CATALOGO.slice(0, 5);

      if (!matches.length) {
        resultados.innerHTML = `<p style="color:var(--nc-text-muted);margin:12px 0 0;">Sin títulos para "${q}".</p>`;
        return;
      }

      resultados.innerHTML = matches
        .map(
          (m) => `
          <a href="${m.url}" style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:8px;background:var(--nc-bg-input);color:var(--nc-text-primary);text-decoration:none;margin-top:8px;">
            <span><strong>${m.titulo}</strong><br><small style="color:var(--nc-text-muted);">${m.director} · ${m.genero}</small></span>
            <span class="nc-badge ${m.tipo === "suscripcion" ? "nc-badge--suscripcion" : "nc-badge--renta"}">${m.tipo === "suscripcion" ? "SUSCRIPCIÓN" : "RENTA"}</span>
          </a>`
        )
        .join("");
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

    btnLista?.addEventListener("click", () => {
      const activo = btnLista.getAttribute("aria-pressed") === "true";
      btnLista.setAttribute("aria-pressed", String(!activo));
      mostrarToast(!activo ? "Agregada a Mis listas." : "Eliminada de Mis listas.");
    });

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

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const correo = document.getElementById("auth-correo")?.value.trim();
      const pass = document.getElementById("auth-password")?.value.trim();
      if (!correo || !pass) {
        mostrarToast("Completa tu correo y contraseña para continuar.");
        return;
      }
      mostrarToast(`Bienvenido a Nuestro Cine MX (${correo}).`);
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

  document.addEventListener("DOMContentLoaded", () => {
    initBusquedaGlobal();
    initFiltrosCatalogo();
    initReproduccion();
    initAcceso();
    initPerfilYTokens();
  });
})();
