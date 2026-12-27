# Plan de Implementación — Portal Guía del Sistema de Diseño Nuestro Cine MX

Objetivo: Construir un **sitio web de documentación completo** (equivalente a `https://www.snd.gob.mx/` en estructura y rigor) para el proyecto **`nuestrocine_estilo`**, basado 100% en la identidad visual **Dark Cinema** extraída de las 38 pantallas *High Fidelity* (`75:1315`) de **NUESTRO CINE** en Figma y la skill `nuestrocine-estilo`.

---

## 1. Arquitectura de Información (Espejo de `snd.gob.mx`)

El portal ofrecerá una **barra superior fija (`104px`)** con las 5 secciones principales, un **buscador global de documentación**, un **menú lateral (sidebar) contextual** por sección y bloques de **vista previa interactiva + código HTML/CSS copiable** en cada elemento.

| Sección | Contenido principal |
| :--- | :--- |
| **Inicio** | Propósito del Sistema de Diseño Nuestro Cine MX (`v1.0.0`), principios visuales (*Dark Cinema*, accesibilidad WCAG, consistencia streaming), accesos directos a las 4 secciones y resumen de arquitectura de las 38 pantallas de Figma. |
| **Comenzar** | Guía de arranque rápido: carga de Google Fonts (`DM Sans` + `Inter`), importación de `tokens.css` / `nuestrocine.css` / `nuestrocine.js`, plantilla HTML base lista para copiar, convenciones de clases (`.nc-*`), reglas no negociables y uso conjunto con la skill `.agents/skills/nuestrocine-estilo/`. |
| **Estilos** | Subsecciones en sidebar:<br>1. **Colores:** Superficies Dark Mode (`#000000`, `#1E1E1E`, `#242424`, `#272727`, `#2E2E2E`, `#3D3D3D`), Acentos (`#FED530`, `#FFD631`, `#E3A73A`), Textos y etiquetas (`rgba(128,128,128,0.40)`), Degradados (`--nc-grad-hero`, `--nc-grad-card`), muestras clicables para copiar HEX/variable y usos prohibidos.<br>2. **Tipografía:** Escala completa `DM Sans` (`72px` Display Hero hasta `13px` Badge Black, `lnum`/`pnum`) + `Inter` (fechas y metadatos de reseñas).<br>3. **Retícula y Espaciado:** Lienzo `1533px`, contenedor `max-width: 1323px`, rejilla de 4 columnas `16:9` (`319×179px`, `gap: 16px`) y breakpoints responsivos (`xs`, `sm`, `md`, `lg`, `xl`).<br>4. **Radios, Sombras e Iconografía:** Radios (`3px`, `5px`, `8px`, `12px`, `21px`), elevaciones (`--nc-shadow-sm`, `--nc-shadow-lg`) y set de iconos de streaming. |
| **Componentes** | Catálogo interactivo (vista previa en vivo + anatomía + estados + accesibilidad ARIA + código copiable) para:<br>1. Header / Barra de navegación (`104px` + indicador activo `#FED530` `40×4px`)<br>2. Hero Cinematográfico (`--nc-grad-hero` + botón Play central)<br>3. Tarjetas de catálogo `16:9` y Carriles<br>4. Botones (Primario `#FED530`, Secundario, Fantasma, Icono `51×51px`, Play)<br>5. Badges y Etiquetas (`SUSCRIPCIÓN`, `RENTA`, `Etiqueta` de género)<br>6. Formularios e Inputs oscuros (`#272727`, labels `DM Sans Black`)<br>7. Buscador en Modal y Barra de Filtros (Pills)<br>8. Submenú / Tabs de Perfil (`sub menu`)<br>9. Modales, Toasts y Valoración con Estrellas (`#FFD631`)<br>10. Tarjetas de Reparto, Reseñas y Planes de Suscripción<br>11. Footer institucional oscuro |
| **Plantillas** | Galería de plantillas completas basadas en las pantallas reales de Figma, con previsualización interactiva en vivo y código descargable:<br>1. **Home / Catálogo de Streaming** (`Home`)<br>2. **Vista de Reproducción y Ficha Técnica** (`Vista reproduccion` / `Vista serie`)<br>3. **Autenticación** (`Iniciar sesion` / `Registro`)<br>4. **Perfil de Usuario y Suscripciones** (`Perfil` / `Pricing Plan`) |

---

## 2. Arquitectura Técnica Propuesta

Separación limpia entre la **librería reutilizable de Nuestro Cine MX** y la **capa del portal de documentación**:

```text
nuestrocine_estilo/
├── PLAN_GUIA_NUESTROCINE.md
├── portal-guia/                      # (o raíz, según decisión)
│   ├── index.html                    # Inicio del Sistema de Diseño
│   ├── comenzar.html                 # Comenzar (instalación, base, reglas)
│   ├── estilos.html                  # Colores, Tipografía, Retícula, Radios/Iconos
│   ├── componentes.html              # 11+ componentes interactivos + código copiable
│   ├── plantillas.html               # Galería de plantillas + vista en vivo
│   └── assets/
│       ├── css/
│       │   ├── nuestrocine-tokens.css    # Variables CSS oficiales (:root)
│       │   ├── nuestrocine-ui.css        # Librería de componentes (.nc-*)
│       │   └── docs-portal.css           # Layout del portal (sidebar, code blocks, tablas)
│       ├── js/
│       │   ├── nuestrocine-ui.js         # Interactividad reutilizable (modales, toasts, tabs, filtros)
│       │   └── docs-portal.js            # Buscador de documentación, copy-code, scrollspy sidebar
│       └── img/                          # Logotipo horizontal blanco (si se descarga de Figma)
└── .agents/skills/nuestrocine-estilo/    # Skill actualizada con el portal/kit y .zip opcional
```

---

## 3. Fases de Ejecución

1. **Fase 1 — Fundación y Librería Core:**
   - Separar los tokens oficiales (`nuestrocine-tokens.css`), la librería de componentes reutilizables (`nuestrocine-ui.css` y `nuestrocine-ui.js`) y la capa de documentación (`docs-portal.css` y `docs-portal.js` con botón "Copiar código", scrollspy del sidebar y buscador instantáneo).
   - Descargar el logotipo oficial horizontal blanco desde Figma (si el usuario lo aprueba) para evitar URLs temporales.
2. **Fase 2 — Construcción de Secciones (`Inicio`, `Comenzar`, `Estilos`):**
   - Maquetar `index.html`, `comenzar.html` y `estilos.html` con muestras interactivas de color, especímenes tipográficos reales, visualizador responsivo de la retícula 12/4 columnas y matriz de contraste/usos prohibidos.
3. **Fase 3 — Construcción de `Componentes` y `Plantillas`:**
   - Implementar `componentes.html` con los 11 bloques de componentes interactivos + pestaña/bloque de código HTML/CSS copiable en cada uno.
   - Implementar `plantillas.html` enlazando y previsualizando las 4 plantillas completas (*Home*, *Reproducción*, *Acceso*, *Perfil/Planes*).
4. **Fase 4 — Verificación QA en Chrome y Empaquetado:**
   - Validar sintaxis JS/HTML, levantar servidor local y probar todas las páginas en Chrome (0 errores de consola, 0 recursos 404, footer sin solapamiento, copy-to-clipboard, buscador, filtros, accesibilidad teclado y vista responsiva).
   - (Opcional) Integrar los archivos verificados en `.agents/skills/nuestrocine-estilo/` y generar `nuestrocine-estilo-skill.zip`.

---

## 4. Preguntas antes de iniciar la implementación

1. **Estructura de páginas:** ¿Prefieres una página por sección principal con sidebar y anclas (`comenzar.html`, `estilos.html`, `componentes.html`, `plantillas.html`) o subpáginas separadas en carpetas (`/estilos/colores.html`, `/componentes/botones.html`, etc.)?
2. **Ubicación dentro de `nuestrocine_estilo`:** ¿Lo creamos en una subcarpeta `portal-guia/` (conservando las 4 vistas demo actuales intactas) o reemplazamos la raíz del proyecto integrando las 4 vistas dentro de `plantillas/`?
3. **Logotipo oficial:** ¿Descargamos el logotipo PNG oficial horizontal blanco desde tu archivo de Figma (`Logo-horizontal-NCMX-blanco`) para el header y footer del portal, o preferimos un logotipo 100% tipográfico/SVG ligero?
4. **Empaquetado final de la skill:** Al concluir, ¿integramos la librería y el portal guía dentro de la skill `nuestrocine-estilo` y generamos `nuestrocine-estilo-skill.zip`?
