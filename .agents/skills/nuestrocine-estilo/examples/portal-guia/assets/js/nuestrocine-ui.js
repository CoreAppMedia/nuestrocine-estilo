/**
 * Nuestro Cine MX — Librería JS Reutilizable (nuestrocine-ui.js)
 * Provee: Toast, Tabs, Filter Pills y Modales accesibles.
 */

(function () {
  "use strict";

  function showToast(mensaje) {
    document.querySelectorAll(".nc-toast").forEach((el) => el.remove());
    const toast = document.createElement("div");
    toast.className = "nc-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.textContent = mensaje;
    document.body.appendChild(toast);
    window.setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 3400);
  }

  function initTabs() {
    document.querySelectorAll("[data-nc-tabs]").forEach((group) => {
      const tabs = group.querySelectorAll(".nc-tab[data-tab]");
      const panels = group.querySelectorAll("[data-panel]");
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const target = tab.dataset.tab;
          tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
          panels.forEach((p) => {
            p.hidden = p.dataset.panel !== target;
          });
        });
      });
    });
  }

  function initFilterPills() {
    document.querySelectorAll("[data-nc-filters]").forEach((bar) => {
      const pills = bar.querySelectorAll(".nc-filter-pill");
      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          pills.forEach((p) => p.setAttribute("aria-pressed", String(p === pill)));
          showToast(`Filtro activo: ${pill.textContent.trim()}`);
        });
      });
    });
  }

  function initModals() {
    document.querySelectorAll("[data-nc-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.ncOpenModal);
        if (modal) modal.hidden = false;
      });
    });

    document.querySelectorAll("[data-nc-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = btn.closest(".nc-modal");
        if (modal) modal.hidden = true;
      });
    });

    document.querySelectorAll(".nc-modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.hidden = true;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".nc-modal:not([hidden])").forEach((m) => {
          m.hidden = true;
        });
      }
    });
  }

  window.NuestroCineUI = { showToast };

  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initFilterPills();
    initModals();
  });
})();
