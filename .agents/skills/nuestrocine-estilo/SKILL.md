---
name: nuestrocine-estilo
description: >-
  Guía maestra de diseño e implementación frontend del sistema visual de Nuestro Cine MX
  (IMCINE), extraída directamente del archivo Figma "NUESTRO CINE" (página High Fidelity,
  38 pantallas). Usa esta skill al diseñar, maquetar o implementar interfaces, catálogos
  de películas/series/festivales, reproductores, pantallas de inicio de sesión, perfiles
  de usuario o planes de suscripción con la identidad oscura cinematográfica de Nuestro Cine MX.
---

# Nuestro Cine MX — Guía de Sistema de Diseño (`nuestrocine-estilo`)

Fuente maestra: Archivo Figma **NUESTRO CINE** (página `High Fidelity`, `75:1315`, 38 vistas de escritorio a `1533px`).

## Cuándo cargar las referencias

- **Tokens exactos (colores, degradados, sombras, radios, tipografía `DM Sans` e `Inter`):** [references/colores-y-tipografia.md](./references/colores-y-tipografia.md)
- **Anatomía de componentes y mapa de las 38 pantallas (Header, Hero, Cards 16:9, Auth, Reproducción, Perfil, Suscripciones, Footer):** [references/componentes-y-pantallas.md](./references/componentes-y-pantallas.md)
- **Archivos base listos para copiar:**
  - [examples/tokens-nuestrocine.css](./examples/tokens-nuestrocine.css)
  - [examples/plantilla-nuestrocine.html](./examples/plantilla-nuestrocine.html)
- **Portal guía completo (estilo `snd.gob.mx`, 5 páginas + librería modular + logo oficial):**
  - [examples/portal-guia/index.html](./examples/portal-guia/index.html) — Inicio del Sistema de Diseño Nuestro Cine MX.
  - [examples/portal-guia/comenzar.html](./examples/portal-guia/comenzar.html) — Instalación, estructura base, convenciones `.nc-*` y accesibilidad.
  - [examples/portal-guia/estilos.html](./examples/portal-guia/estilos.html) — Colores con copiado, tipografía `DM Sans`/`Inter`, retícula 4 cols y radios.
  - [examples/portal-guia/componentes.html](./examples/portal-guia/componentes.html) — Catálogo interactivo con código copiable.
  - [examples/portal-guia/plantillas.html](./examples/portal-guia/plantillas.html) — Galería de plantillas completas.
- **Kit completo de vistas demo verificadas (HTML + CSS/JS maestros):**
  - [examples/kit-completo/index.html](./examples/kit-completo/index.html), [reproduccion.html](./examples/kit-completo/reproduccion.html), [acceso.html](./examples/kit-completo/acceso.html), [perfil.html](./examples/kit-completo/perfil.html) + `assets/css/maestro.css` y `assets/js/maestro.js`.

---

## 1. Principios de identidad visual

1. **Dark Mode cinematográfico por defecto:** el lienzo principal es `#1E1E1E` (`--nc-bg-primary`) con barras y viñetas en negro puro `#000000` (`--nc-bg-void`) y superficies escalonadas (`#242424`, `#272727`, `#2E2E2E`, `#3D3D3D`). Nunca usar fondos blancos como lienzo general.
2. **Acento amarillo único para acciones principales:** `#FED530` (`--nc-accent-yellow`) reservado para CTAs primarios (siempre con texto oscuro `#1E1E1E`), indicador activo de navegación (`40×4px`) y badge `SUSCRIPCIÓN`. Para `RENTA` se usa ámbar `#E3A73A` (`border-radius: 21px`), y para iconos/estrellas `#FFD631`.
3. **Tipografía oficial:**
   - **`DM Sans`** (`400`, `500`, `700`, `900`) como familia principal de marca, títulos, navegación, botones y etiquetas (`font-feature-settings: "lnum" 1, "pnum" 1;`).
   - **`Inter`** (`400`, `600`) como apoyo puntual en metadatos de reseñas, fechas (`15px/140%`) y acciones secundarias (`Compartir`, `Usuario`).
4. **Jerarquía cinematográfica de contenido:** hero de ancho completo (`909px` en escritorio) con degradado inferior a negro puro (`rgba(0,0,0,0)` → `#000000`) y carriles de tarjetas **16:9** (`319×179px`, 4 columnas dentro de un contenedor máximo de `1323px`).

---

## 2. Configuración rápida (Google Fonts + CSS Tokens)

Incluye `DM Sans` e `Inter` en `<head>` junto con [examples/tokens-nuestrocine.css](./examples/tokens-nuestrocine.css):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;0,9..40,900;1,9..40,400&family=Inter:wght@400;600&display=swap"
  rel="stylesheet"
/>
```

Tokens esenciales:

| Rol | Variable CSS | Valor |
| :--- | :--- | :--- |
| Fondo principal | `--nc-bg-primary` | `#1E1E1E` |
| Barra / Negro puro | `--nc-bg-void` | `#000000` |
| Tarjetas / Paneles | `--nc-bg-surface` | `#242424` |
| Campos de entrada | `--nc-bg-input` | `#272727` |
| Superficie elevada / Footer | `--nc-bg-elevated` | `#2E2E2E` |
| CTA Primario / Activo | `--nc-accent-yellow` | `#FED530` |
| Iconos / Estrellas | `--nc-accent-gold` | `#FFD631` |
| Badge Renta | `--nc-accent-amber` | `#E3A73A` |
| Texto principal | `--nc-text-primary` | `#FFFFFF` |
| Texto secundario / Nav inactivo | `--nc-text-secondary` | `#E6E6E6` |
| Metadatos / Reseñas | `--nc-text-muted` | `#B3B3B3` |
| Placeholders / Legales | `--nc-text-subtle` | `#929292` |

---

## 3. Reglas de maquetación y componentes

1. **Contenedor y márgenes:** lienzo de referencia `1533px`, contenedor centrado `max-width: 1323px` (márgenes laterales de `~104px` en escritorio, `24px` en tablet, `16px` en móvil).
2. **Header fijo/superior (`104px`):** logotipo horizontal blanco de Nuestro Cine MX a la izquierda (`~154×28px`), menú horizontal (`gap: 30px`) con 7 secciones (`Inicio`, `Largometrajes`, `Cortometrajes`, `Series`, `Festivales`, `Colecciones`, `Infantil`), barra inferior amarilla `#FED530` (`40×4px`) bajo la sección activa, icono de búsqueda (`24px`) y perfil (`avatar 48×48px` + `Usuario`).
3. **Tarjetas de catálogo (16:9):** proporción `16:9` (`319×179px`, 4 columnas con `gap: 16px`), scrim inferior oscuro (`--nc-grad-card`), título en `DM Sans Black 16px/20px` blanco y badge opcional (`SUSCRIPCIÓN` en `#FED530` con `r: 5px` o `RENTA` en `#E3A73A` con `r: 21px`, texto `#1E1E1E` `13px Black`).
4. **Formularios y autenticación:** campos sin borde duro en `#272727` (`height: 42px`), etiquetas arriba en `DM Sans Black 24px` blanco, botones principales en `#FED530` (`height: 42px`, `border-radius: 8px`, texto `#1E1E1E` `16px Medium`).
5. **Accesibilidad:** mantener contraste alto (`#1E1E1E` sobre `#FED530` supera WCAG AAA; `#FFFFFF` y `#E6E6E6` sobre `#1E1E1E` superan WCAG AAA), `focus-visible` visible en `#FED530`, `<label>` asociados y navegación completa por teclado.
6. **Optimización de activos (`.webp`):** convertir y servir siempre logotipos e imágenes raster en formato **`.webp`** (conservando el original en la misma carpeta como respaldo) para reducir peso y acelerar el renderizado.

---

## 4. Lista de verificación (QA antes de entregar)

- [ ] Fondo oscuro `#1E1E1E` aplicado como lienzo base y `DM Sans` cargada con pesos `400`, `500`, `700` y `900`.
- [ ] Botones primarios `#FED530` siempre llevan texto oscuro `#1E1E1E` (nunca blanco sobre amarillo) y `border-radius: 8px`.
- [ ] Header de `104px` con indicador activo `#FED530` (`40×4px`) y navegación responsiva en pantallas pequeñas.
- [ ] Tarjetas de catálogo respetan relación `16:9` con scrim inferior para garantizar legibilidad del título sobre fotogramas claros.
- [ ] Todos los enlaces, botones, tarjetas interactivas e inputs cuentan con estado `:focus-visible` en `#FED530` y atributos ARIA apropiados.
