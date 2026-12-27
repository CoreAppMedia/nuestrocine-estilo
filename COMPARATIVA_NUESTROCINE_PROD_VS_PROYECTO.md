# Comparativa Integral: `https://www.nuestrocine.mx/` (Producción) vs. `nuestrocine_estilo` (Nuestro Proyecto)

Fecha de auditoría: 27 de diciembre de 2026  
Objetivo: Identificar con precisión **qué nos falta**, **qué debemos mejorar respecto a producción** y **en qué aspectos nuestro proyecto ya supera al sitio actual**, para definir la guía definitiva antes de implementar cambios.

---

## 1. Resumen Ejecutivo

| Dimensión | `nuestrocine.mx` (Producción) | `nuestrocine_estilo` (Nuestro proyecto) | Veredicto |
| :--- | :--- | :--- | :--- |
| **Identidad visual** | Negro `#000000` + dorado `~#F5C03A`, sin sistema de tokens público | Dark Cinema `#1E1E1E`/`#000000` + `#FED530`/`#E3A73A` fiel a Figma + tokens CSS | **Nuestro proyecto es superior** |
| **Portal de documentación** | Inexistente | Portal guía 5 páginas (`portal-guia/`) + skill portátil + GitHub | **Nuestro proyecto es superior** |
| **Precios y reglas de negocio** | Reales: Mensual `$80 MN`, Trimestral `$200 MN`, Semestral `$400 MN`, Renta `$45 MX` (48 h), Gratis, Canjear código | Genéricos (Por título / Mensual / Anual sin precios reales ni Trimestral/Semestral) | **Falta en nuestro proyecto** |
| **Identidad institucional** | Logos de **Secretaría de Cultura** e **IMCINE**, correo `contacto.nuestrocine@imcine.gob.mx`, Legal/ARCO | Solo logo Nuestro Cine MX (sin logos institucionales ni aviso legal/contacto) | **Falta en nuestro proyecto** |
| **Catálogo y taxonomía** | 59 géneros sin normalizar (duplicados), sin filtro por año/formato/LSM, scroll infinito | Filtros por acceso/categoría, pero falta vista dedicada `/catalogo`, ordenamiento y filtros avanzados | **Oportunidad compartida** |
| **Ficha de película** | 5 acciones (`Mi lista`, `Compartir`, `Valorar`, `Ver después`, `Me gusta`), pills `B/HD/Español/México`, tags clicables, tabs `Más información`/`Valoraciones`, recomendaciones | 4 acciones, ficha técnica, reparto y reseñas interactivas, pero faltan `Ver después`, `Me gusta`, pills de clasificación/idioma/país, tags clicables y recomendaciones | **Falta complementar** |
| **Búsqueda** | Agrupada por **Películas / Directores / Actores** (con bug visual de paréntesis `(` `)`) | Modal de búsqueda por título/director/género sin agrupación por entidad | **Falta complementar** |
| **Landing Pre-Login** | Entra directo al catálogo con banner sticky que tapa botones | Vista `bienvenida.html` estilo Netflix MX con Email CTA, Tendencias 1–6, Beneficios y FAQ | **Nuestro proyecto es superior** |
| **Accesibilidad y QA** | Múltiples fallos: banner tapa CTA, header transparente se mezcla con texto, `alt="streamlab-image"`, checkbox de términos *después* del botón Enviar | 0 errores consola, 0 solapamientos, WCAG AAA `#1E1E1E`/`#FED530`, `focus-visible`, ARIA completo | **Nuestro proyecto es superior** |

---

## 2. Qué nos hace falta (Gaps frente a `nuestrocine.mx`)

### 2.1 Modelo de negocio, planes y contenido real
1. **Planes oficiales reales:** producción ofrece **Mensual (`$80 MN`)**, **Trimestral (`$200 MN`)** y **Semestral (`$400 MN`)** (no Anual), además de **Renta individual (`$45 MX` por 48 horas)** y catálogo **Gratis**.
2. **Badge / filtro `Gratis`:** en producción existe el catálogo `Gratis` (incluso con versiones en Lengua de Señas Mexicana — LSM), mientras nuestro proyecto solo contempla `SUSCRIPCIÓN` y `RENTA`.
3. **Canjear código promocional:** componente/modal para ingresar códigos promocionales (presente en el menú `Más → Canjear código`).
4. **Páginas institucionales de soporte:** **Contacto** (formulario + correo oficial `contacto.nuestrocine@imcine.gob.mx`), **Legal / Privacidad / Derechos ARCO** y **Centro de Ayuda / FAQ completo** (8 categorías incluyendo apps Android, iOS y Android TV).

### 2.2 Componentes y vistas funcionales faltantes
1. **Vista dedicada de Catálogo (`/catalogo`) con barra de filtros avanzada:**
   - Filtro por **Género** (taxonomía limpia y normalizada), **Acceso** (`Gratis`, `Suscripción`, `Renta`), **Formato** (`Largometraje`, `Cortometraje`, `Serie`), **Ordenamiento** (`Más recientes`, `Más antiguos`, `A-Z`, `Z-A`), **Accesibilidad** (`LSM`, `Subtítulos`) y **chips activos con botón `Borrar todos`**.
2. **Variante de tarjeta vertical `2:3` (Póster):** producción usa pósters verticales `2:3` en **Colecciones** (21 colecciones) y en destacados (*Nominadas al Ariel*), complementando las tarjetas `16:9` de catálogo general.
3. **Complementos en Ficha de Película (`reproduccion.html`):**
   - Pills de especificaciones técnicas en el hero: **Clasificación** (`A`, `B`, `B15`, `C`), **Calidad** (`HD`), **Idioma** (`Español`), **País** (`México`) e indicador de **Accesibilidad** (`LSM` / `CC`).
   - Botón CTA contextual con precio real: **`Réntala en $45 MX por 48 hrs`** / **`Ver con Suscripción`** / **`Ver gratis`**.
   - Completar la barra a **5 acciones**: `Mi lista`, `Ver después`, `Me gusta`, `Valorar` y `Compartir`.
   - Tabs de contenido (`Más información` vs `Valoraciones`), **tags temáticos clicables** y bloque **"Si te gustó, te recomendamos"** (4 tarjetas relacionadas).
4. **Búsqueda agrupada por entidad:** mostrar resultados separados en **Títulos**, **Directores** y **Actores/Reparto** (con vista de ficha de integrante/director).
5. **Secciones de Festivales (`/colaboraciones`) y Colecciones (`/colecciones`):** plantillas dedicadas para ciclos, focos editoriales (ej. *Foco Nuestro Cine MX*) y muestras como ENAC, Shorts México, DOQUMENTA o Infancias.
6. **Registro completo y Recuperar contraseña:** en `acceso.html`, añadir toggle **"Mostrar contraseña"**, reglas visibles de contraseña (8+ caracteres, número y símbolo), flujo de **Recuperar contraseña** y checkbox de Términos/Privacidad **antes** del botón Enviar.
7. **Footer institucional completo:** incorporar marcas de **Secretaría de Cultura** e **IMCINE**, enlaces a **Contacto**, **Legal**, **FAQ**, **Planes** y sección de **Apps disponibles (Android, iOS, Android TV)**.

---

## 3. Problemas de `nuestrocine.mx` que debemos corregir en nuestro estándar

Estos son fallos detectados en la auditoría en vivo de producción que **NO debemos replicar** y que nuestra guía debe prevenir explícitamente:

1. **Banner sticky inferior invasivo:** en producción cubre los botones `SUSCRÍBETE` en `/suscription` y tiene falta de ortografía (`"Aun"` sin acento). *Solución:* usar banners integrados en el flujo (como `.nc-promo-strip` en `bienvenida.html`) y nunca tapar CTAs.
2. **Header transparente ilegible al hacer scroll:** en producción las tarjetas pasan detrás del menú y hacen ilegibles los textos. *Solución:* header sólido `#000000` (o transición a sólido al hacer scroll).
3. **Taxonomía sucia de 59 géneros:** duplicados como `Social`/`social` y `Terror`/`Horror`. *Solución:* definir un catálogo curado de 12–15 géneros normalizados en la guía.
4. **Checkbox legal mal ubicado en Registro:** producción coloca la aceptación de Términos *debajo* del botón `Enviar` y limita el año de nacimiento a `2024`. *Solución:* checkbox siempre *arriba* del CTA y cálculo dinámico de años.
5. **Deuda de accesibilidad y SEO:** `alt="streamlab-image"` genérico, icono de cuenta sin nombre accesible, paréntesis `(` `)` rotos en `/search`, copyright `© 2024` y ruta `/suscription` mal escrita.
6. **Accesibilidad LSM tratada como película duplicada:** en producción hay entradas separadas `(versión lengua de señas mexicana)`. *Solución:* incluir badge/filtro `LSM` y selector de pistas en el reproductor.

---

## 4. Ventajas donde `nuestrocine_estilo` ya es superior

Conservar y potenciar estos diferenciadores en las siguientes iteraciones:

1. **Sistema de Diseño documentado y gobernable:** `portal-guia/` (Inicio, Comenzar, Estilos, Componentes, Plantillas) + tokens CSS (`--nc-*`) + skill reutilizable en GitHub (`CoreAppMedia/nuestrocine-estilo`) y `.zip`.
2. **Pre-Login de alta conversión (`bienvenida.html`):** primera vista clara estilo Netflix MX con captura de correo conectada al registro, carrusel numerado de tendencias con ficha rápida, beneficios, planes y FAQ sin banners invasivos.
3. **Calidad visual y accesibilidad WCAG AAA:** contraste validado (`#1E1E1E` sobre `#FED530`), `focus-visible` consistente, modales con `Escape`, toasts no bloqueantes y cero solapamiento de layout.
4. **Arquitectura limpia sin deuda técnica:** 0 errores en consola, 0 recursos 404, tipografía `DM Sans` + `Inter` consistente y componentes modulares.

---

## 5. Preguntas clave antes de actualizar el proyecto

Antes de modificar cualquier vista, componente o la skill `nuestrocine-estilo`, necesitamos definir 4 decisiones:

1. **Precios y modelo de planes:** ¿Actualizamos todas las vistas (`bienvenida.html`, `perfil.html`, `portal-guia/`) a los **precios reales de producción** (`Mensual $80 MN`, `Trimestral $200 MN`, `Semestral $400 MN`, `Renta $45 MX / 48 h` + badge **`GRATIS`**)? los rpecios actumente son de ejempolo, pues el proyecto nuestrocine_backend es el que define todo el modelo de negocio. Por lo tanto solo **actualizamos si es necesario**.
2. **Nuevas vistas a crear:** ¿Qué vistas nuevas quieres agregar en esta fase? (Ej. `catalogo.html` con filtros normalizados + `Gratis`/LSM, `festivales-colecciones.html` con pósters `2:3`, y/o modal de `Canjear código` + sección `Contacto/Legal`).
   agreguemos todas las vistas faltantes.
3. **Institucionalidad en Footer:** ¿Incluimos en el footer los bloques oficiales de **Secretaría de Cultura + IMCINE**, correo `contacto.nuestrocine@imcine.gob.mx`, enlaces a **Legal/Contacto/FAQ** y badges de **Apps (Android / iOS / Android TV)**?
   SI, INCLUYE TODO. de ser posible extrae los logos de la secreatia de cultura. los logos oficales de neustro cine los acabo de subir al poryecto en la ruta /Users/oscarr/Desktop/python/nuestrocine_estilo/portal-guia/assets/img/ en dos carpetas para los formatos horizontal y vertical.
4. **Flujo de entrada por defecto:** ¿Quieres que la nueva landing `bienvenida.html` pase a ser la entrada principal para usuarios no autenticados y que `index.html` quede como el Home autenticado (o renombrar a `home.html` y promover `bienvenida.html` a `index.html`)?
   NO, dejamos las cosas como estan actualmente.

---

## 6. Decisiones Confirmadas y Hoja de Ruta v2.0 (Pendiente de Aprobación Final)

Con base en tus respuestas, este es el alcance exacto que se implementará una vez que lo apruebes:

1. **Modelo de planes y badges oficiales:**
   - Actualizar `bienvenida.html`, `perfil.html` y `portal-guia/` a los montos reales: **Plan Mensual (`$80 MN`)**, **Plan Trimestral (`$200 MN`)**, **Plan Semestral (`$400 MN`)** y **Renta individual (`$45 MX` por 48 h)**, con aviso *"Todos nuestros precios incluyen IVA. Cancela cuando quieras."*
   - Incorporar el nuevo badge oficial **`.nc-badge--gratis`** (`GRATIS`) y el badge de accesibilidad **`LSM`** (Lengua de Señas Mexicana).
2. **Nuevas vistas y componentes funcionales:**
   - **`catalogo.html`:** vista dedicada de catálogo con taxonomía limpia de géneros (sin duplicados), filtros por Acceso (`Gratis`, `Suscripción`, `Renta`), Formato (`Largometraje`, `Cortometraje`, `Serie`), Accesibilidad (`LSM` / `Subtítulos`), Ordenamiento (`Más recientes`, `Más antiguos`, `A-Z`, `Z-A`) y chips activos con botón **`Borrar todos`**.
   - **`festivales.html`:** vista de **Festivales, Ciclos y Colecciones** incorporando la variante oficial de **tarjetas póster verticales `2:3` (`.nc-card--poster`)**.
   - **Mejoras en `reproduccion.html`:** pills técnicos (`B`, `HD`, `Español`, `México`, `LSM`), botón CTA contextual (`Réntala en $45 MX por 48 hrs` / `Ver con Suscripción`), barra completa de **5 acciones** (`Mi lista`, `Ver después`, `Me gusta`, `Valorar`, `Compartir`), pestañas `Más información` / `Valoraciones`, tags temáticos clicables y carril **"Si te gustó, te recomendamos"**.
   - **Mejoras transversales:** modal **Canjear código promocional**, búsqueda global agrupada por **Títulos / Directores / Actores**, y en `acceso.html` toggle **Mostrar contraseña**, reglas visibles de contraseña y checkbox legal ubicado *antes* del botón Enviar.
3. **Footer institucional y soporte:**
   - Añadir bloque institucional **Secretaría de Cultura · IMCINE**, correo `contacto.nuestrocine@imcine.gob.mx`, enlaces de **Contacto / Legal / ARCO / FAQ** y badges de ecosistema **Android · iOS · Android TV**.
4. **Rutas, Portal Guía, Skill y GitHub:**
   - Conservar `bienvenida.html` como entrada pública pre-login e `index.html` como Home autenticado.
   - Documentar todas las incorporaciones en `portal-guia/` y en `.agents/skills/nuestrocine-estilo/`, regenerar `nuestrocine-estilo-skill.zip`, verificar en Chrome (0 errores) y dejar listo para subir a `CoreAppMedia/nuestrocine-estilo`.

---

## 7. Checklist de Seguimiento v2.0 (Estado de Implementación)

### A. Faltantes de producción incorporados a nuestro proyecto
- [x] **Precios reales de suscripción y renta** (`$80 MN` Mensual, `$200 MN` Trimestral, `$400 MN` Semestral, `$45 MX` Renta 48 h, aviso de IVA) — actualizado en `bienvenida.html`, `perfil.html`, `reproduccion.html` y `catalogo.html`.
- [x] **Badges oficiales `GRATIS` (`.nc-badge--gratis`) y `LSM` (`.nc-badge--lsm`)** — añadidos a `maestro.css`, `index.html`, `catalogo.html`, `festivales.html` y `perfil.html` (Tokens).
- [x] **Vista dedicada `catalogo.html` con filtros avanzados** — géneros normalizados sin duplicados, filtro por acceso (`Gratis`/`Suscripción`/`Renta`), formato (`Largometraje`/`Cortometraje`/`Serie`), accesibilidad (`Solo con LSM`), ordenamiento (`Más recientes`/`Más antiguos`/`A–Z`/`Z–A`) y chips activos con botón `Borrar todos`.
- [x] **Vista `festivales.html` y tarjetas póster verticales `2:3` (`.nc-card--poster`)** — Festivales/muestras (`16:9`) + Colecciones editoriales (`2:3`).
- [x] **Mejoras en `reproduccion.html`** — pills técnicos (`B`, `HD`, `Español`, `México`, `LSM disponible`), CTA contextual (`Reproducir con Suscripción` / `Réntala en $45 MX por 48 hrs`), barra completa de **5 acciones** (`Mi lista`, `Ver después`, `Me gusta`, `Valorar`, `Compartir`), tags temáticos clicables hacia `catalogo.html` y carril **"Si te gustó, te recomendamos"**.
- [x] **Búsqueda global agrupada por entidad** — agrupa resultados en **Títulos**, **Directores** y **Actores / Reparto** sin paréntesis rotos (`maestro.js`).
- [x] **Modal `Canjear código promocional`** — accesible desde el header en `catalogo.html` con validación y toast.
- [x] **Mejoras en `acceso.html`** — toggle **Mostrar/Ocultar contraseña**, reglas visibles (8+ caracteres, número y símbolo) y checkbox de Términos/Privacidad ubicado **antes** del botón Enviar.
- [x] **Footer institucional completo** — Secretaría de Cultura · IMCINE, `contacto.nuestrocine@imcine.gob.mx`, enlace a Legal/ARCO, copyright `© 2026` y badges de ecosistema **Android · iOS · Android TV**.
- [x] **Portal guía, skill y `.zip` actualizados** — `portal-guia/plantillas.html`, `.agents/skills/nuestrocine-estilo/` y `nuestrocine-estilo-skill.zip`.

### B. Elementos NO modificados porque nuestra implementación es superior
- [x] **[Conservado — Superior]** **Identidad Dark Cinema `#1E1E1E` + `#FED530` + `DM Sans`/`Inter` con tokens CSS (`--nc-*`)** — más consistente y gobernable que el CSS sin tokens de producción.
- [x] **[Conservado — Superior]** **Landing pública pre-login (`bienvenida.html`)** — flujo de conversión estilo Netflix MX (Email CTA → Registro pre-llenado, Tendencias 1–6 con modal, Beneficios, Planes y FAQ) inexistente en producción.
- [x] **[Conservado — Superior]** **Portal Guía de Documentación (`portal-guia/`) y Skill portátil** — documentación viva con código copiable, buscador interno y `.zip`/GitHub.
- [x] **[Conservado — Superior]** **Header sólido `#000000` y Footer sin solapamiento (`flex-column`)** — garantiza legibilidad total al hacer scroll y cero choques de capas.
- [x] **[Conservado — Superior]** **Accesibilidad WCAG AAA y QA limpio** — contraste `#1E1E1E` sobre `#FED530`, `focus-visible`, ARIA en modales/tabs/acordeones, 0 errores en consola y 0 recursos 404.

### C. Errores de producción explícitamente evitados
- [x] **[Evitado]** Banner sticky inferior tapando botones `SUSCRÍBETE` (reemplazado por `.nc-promo-strip` en el flujo normal).
- [x] **[Evitado]** Taxonomía sucia de 59 géneros con duplicados (`Social`/`social`, `Terror`/`Horror`).
- [x] **[Evitado]** Checkbox legal debajo del botón Enviar y año máximo `2024` hardcodeado en registro.
- [x] **[Evitado]** `alt="streamlab-image"`, paréntesis JSX `(` `)` rotos en búsqueda y copyright `© 2024` desactualizado.
