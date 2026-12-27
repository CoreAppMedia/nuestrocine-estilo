/**
 * Portal Guía Nuestro Cine MX — Interactividad de Documentación (docs-portal.js)
 * Buscador global de la guía, botón "Copiar código", copiado de tokens y scrollspy del sidebar.
 */

(function () {
  "use strict";

  const INDICE_DOCS = [
    { titulo: "Comenzar — Instalación y estructura base", seccion: "Comenzar", url: "comenzar.html#instalacion" },
    { titulo: "Comenzar — Reglas de diseño y Skill", seccion: "Comenzar", url: "comenzar.html#reglas" },
    { titulo: "Estilos — Paleta Dark Cinema y Acentos (#FED530)", seccion: "Estilos", url: "estilos.html#colores" },
    { titulo: "Estilos — Tipografía DM Sans e Inter", seccion: "Estilos", url: "estilos.html#tipografia" },
    { titulo: "Estilos — Retícula 12/4 columnas y Breakpoints", seccion: "Estilos", url: "estilos.html#reticula" },
    { titulo: "Estilos — Radios, Sombras e Iconografía", seccion: "Estilos", url: "estilos.html#radios-iconos" },
    { titulo: "Componentes — Header / Barra de navegación (104px)", seccion: "Componentes", url: "componentes.html#header" },
    { titulo: "Componentes — Hero Cinematográfico", seccion: "Componentes", url: "componentes.html#hero" },
    { titulo: "Componentes — Tarjetas 16:9 y Carriles", seccion: "Componentes", url: "componentes.html#tarjetas" },
    { titulo: "Componentes — Botones (Primario, Secundario, Fantasma)", seccion: "Componentes", url: "componentes.html#botones" },
    { titulo: "Componentes — Badges (SUSCRIPCIÓN, RENTA) y Etiquetas", seccion: "Componentes", url: "componentes.html#badges" },
    { titulo: "Componentes — Inputs y Formularios Oscuros", seccion: "Componentes", url: "componentes.html#formularios" },
    { titulo: "Componentes — Buscador, Filtros, Tabs, Modales y Toasts", seccion: "Componentes", url: "componentes.html#interactivos" },
    { titulo: "Componentes — Reparto, Reseñas y Planes", seccion: "Componentes", url: "componentes.html#contenido" },
    { titulo: "Plantillas — Home / Catálogo de Streaming", seccion: "Plantillas", url: "plantillas.html#plantilla-home" },
    { titulo: "Plantillas — Vista de Reproducción y Ficha Técnica", seccion: "Plantillas", url: "plantillas.html#plantilla-reproduccion" },
    { titulo: "Plantillas — Iniciar sesión y Registro", seccion: "Plantillas", url: "plantillas.html#plantilla-acceso" },
    { titulo: "Plantillas — Perfil y Suscripciones", seccion: "Plantillas", url: "plantillas.html#plantilla-perfil" }
  ];

  function notify(msg) {
    if (window.NuestroCineUI?.showToast) {
      window.NuestroCineUI.showToast(msg);
    }
  }

  function initCopyCode() {
    document.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const codeBlock = btn.closest(".docs-code")?.querySelector("pre");
        if (!codeBlock) return;
        try {
          await navigator.clipboard.writeText(codeBlock.textContent.trim());
          notify("Código copiado al portapapeles.");
        } catch {
          notify("Selecciona el bloque para copiar el código.");
        }
      });
    });

    document.querySelectorAll(".docs-swatch[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          notify(`Copiado: ${val}`);
        } catch {
          notify(`Token: ${val}`);
        }
      });
    });
  }

  function initDocsSearch() {
    const modal = document.getElementById("modal-docs-search");
    const input = document.getElementById("input-docs-search");
    const list = document.getElementById("list-docs-search");
    if (!modal || !input || !list) return;

    function render(q) {
      const term = q.trim().toLowerCase();
      const items = term
        ? INDICE_DOCS.filter(
            (i) => i.titulo.toLowerCase().includes(term) || i.seccion.toLowerCase().includes(term)
          )
        : INDICE_DOCS.slice(0, 6);

      if (!items.length) {
        list.innerHTML = `<p style="color:var(--nc-text-muted);margin:12px 0 0;">Sin resultados para "${q}".</p>`;
        return;
      }

      list.innerHTML = items
        .map(
          (i) => `
          <a href="${i.url}" style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:8px;background:var(--nc-bg-input);color:var(--nc-text-primary);text-decoration:none;margin-top:8px;">
            <span><strong>${i.titulo}</strong></span>
            <span class="nc-tag">${i.seccion}</span>
          </a>`
        )
        .join("");
    }

    document.querySelectorAll("[data-nc-open-modal='modal-docs-search']").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = "";
        render("");
        window.setTimeout(() => input.focus(), 30);
      });
    });

    input.addEventListener("input", () => render(input.value));
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".docs-sidebar__link[href^='#']"));
    if (!links.length) return;

    const sections = links
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCopyCode();
    initDocsSearch();
    initScrollSpy();
  });
})();
