# Componentes y Arquitectura de Pantallas — Nuestro Cine MX

Referencia de componentes y patrones extraídos de las **38 pantallas** de `High Fidelity` (`75:1315`).

---

## 1. Mapa de pantallas del sistema

- **Descubrimiento y Catálogo:** `Home`, `Home 2`, `Largometrajes`, `Cortometrajes`, `Series`, `Festivales`, `Festival vista`, `Colecciones`, `Coleccion`, `Infancias`.
- **Detalle y Reproducción:** `Vista reproduccion`, `Vista serie`, `Reparto`, `Integrante`.
- **Autenticación y Onboarding:** `Iniciar sesion`, `Registro`, `Registro con avatar`, `Avatar`.
- **Perfil y Cuenta:** `Perfil`, `Ajustes perfil`, `Lista abierta`, `Valoraciones`, `Rentas`, `historial`, `Suscripcion`, `Tu cuenta`, `Descargas`.
- **Monetización:** `Suscripciones`, `Pricing Plan`, `Pagos`.
- **Navegación global:** `Header` (`75:2675`), `Menu 1` (`75:3054`), `Menu Perfil` (`146:1662`), `sub menu` (`158:2469`).

---

## 2. Especificación de componentes clave

### 2.1 Header / Barra de navegación (`104px` de alto)
- Contenedor de ancho completo (`height: 104px`, fondo `#000000` o degradado superior transparente sobre Hero).
- **Izquierda:** logotipo horizontal blanco `Nuestro Cine MX` (`154×28px`).
- **Centro:** menú horizontal con `gap: 30px`:
  `Inicio` · `Largometrajes` · `Cortometrajes` · `Series` · `Festivales` · `Colecciones` · `Infantil`.
  - Estado activo: `DM Sans Bold 16px`, `#FFFFFF`, más barra inferior `#FED530` de `40×4px` (`gap: 4px`).
  - Estado inactivo: `DM Sans Regular 16px`, `#E6E6E6`.
- **Derecha:** botón de búsqueda (`24px`, icono lupa blanco) + bloque de perfil (avatar circular `48×48px` + `Usuario` en `DM Sans Bold 16px`).

### 2.2 Hero Cinematográfico (`1533×909px` en escritorio)
- Fotograma de película a ancho completo (`object-fit: cover`) cubierto por `--nc-grad-hero`.
- Bloque de texto alineado a la izquierda (`padding-left: 104px` en escritorio, inferior sobre la viñeta):
  - Título `DM Sans Black 72px/96px` (`#FFFFFF`).
  - Dirección (`DM Sans Bold 20–24px`, `#FFFFFF`).
  - Género (`DM Sans Regular 16–20px`, `#E6E6E6`).
  - CTA principal en `#FED530` + acciones secundarias.

### 2.3 Tarjeta de catálogo 16:9 (`319×179px`) y Carriles
- Rejilla de **4 columnas** dentro del contenedor de `1323px` (`gap: 16px`).
- Aspecto `16:9`, `border-radius: 8px`, `overflow: hidden`, scrim inferior `--nc-grad-card`.
- Título en esquina inferior izquierda (`DM Sans Black 16px/20px`, `#FFFFFF`).
- **Badges de acceso (esquina superior izquierda o derecha):**
  - `SUSCRIPCIÓN`: fondo `#FED530`, texto `#1E1E1E`, `DM Sans Black 13px`, `border-radius: 5px`, padding `4px 10px`.
  - `RENTA`: fondo `#E3A73A`, texto `#1E1E1E`, `DM Sans Black 13px`, `border-radius: 21px`, padding `4px 12px`.

### 2.4 Botones
- **Primario (`.nc-btn--primario`):** fondo `#FED530`, texto `#1E1E1E`, `DM Sans Medium/Bold 16px`, `height: 42px`, `border-radius: 8px`.
- **Secundario (`.nc-btn--secundario`):** fondo `#2E2E2E` (o borde `1px solid #808080`), texto `#FFFFFF`, `border-radius: 8px`.
- **Icono cuadrado / acción:** `51×51px`, `#FED530` con icono `#1E1E1E`, `border-radius: 8px`.
- **Botón Play central (Vista reproducción):** círculo/botón focal `205×205px` centrado sobre el banner (escalable a `72–96px` en móvil).

### 2.5 Pantallas de Autenticación (`Iniciar sesion`, `Registro`)
- Lienzo `#1E1E1E` centrado con flecha de regreso (`arrow_back`) en esquina superior izquierda.
- Logo horizontal blanco centrado (`300×54px`).
- Campos de formulario (`max-width: 536px`, `height: 42px`, fondo `#272727`, texto `#FFFFFF`, placeholder `#9A9AB0`).
- Etiquetas en `DM Sans Black 24px` (`Correo`, `Contraseña`).
- Botones centrados (`max-width: 431px`, `height: 42px`, `#FED530`, `border-radius: 8px`, texto `#1E1E1E`).

### 2.6 Vista de Reproducción (`Vista reproduccion`)
- Banner hero + botón Play central + fila de 4 botones de acción (`96×100px`: Reproducir, Mi lista, Calificar, Compartir).
- Bloque de sinopsis a 2 columnas (`~796px` sinopsis en `#E6E6E6` + columna lateral de ficha técnica: año, duración, dirección, país).
- Fila de etiquetas de género (`Etiqueta`: `94×24px`, `rgba(128,128,128,0.40)`, `border-radius: 3px`, `DM Sans Bold 14px`).
- Secciones inferiores: `Reparto` (avatares circulares + `DM Sans Bold 20px`) y `Reseñas` (tarjetas `#242424`, fecha `Inter 15px #B3B3B3`, estrellas `#FFD631`).

### 2.7 Perfil y Submenú (`Perfil`, `Valoraciones`, `Rentas`, `Suscripcion`)
- Cabecera con avatar circular (`131×130px`), `Nombre Apellido` (`DM Sans Bold 32px`) e icono de edición.
- Submenú horizontal (`sub menu`, ancho `~765px`) con tabs (`Mis listas`, `Valoraciones`, `Rentas`, `Historial`, `Suscripción`, `Tu cuenta`) usando el mismo indicador activo `#FED530`.

### 2.8 Footer (`478px` de altura de referencia)
- Fondo oscuro `#2E2E2E` / `#141414` separado del contenido principal, logotipo de Nuestro Cine MX / IMCINE, columnas de navegación, información de contacto (`Dirección`, teléfono), redes sociales y aviso legal/IVA en `#929292`.

### 2.9 Componentes de Landing Pública Pre-Login (`bienvenida.html`)
- **Captura de correo inline (`.nc-email-cta`):** input `#272727` (`height: 54px`, `r: 8px`) + botón primario `#FED530` (`Comenzar →`) que valida y redirige a `acceso.html?modo=registro&email=...`.
- **Carrusel de Tendencias numerado (`.nc-carousel` / `.nc-trending-card`):** tarjetas `16:10` con numeral delineado en `#FED530` (`1`–`6`), controles anterior/siguiente y modal de ficha rápida al hacer clic.
- **Tarjetas de Beneficios (`.nc-benefit-card`):** rejilla de 4 columnas con gradiente oscuro e icono destacado en `#FED530`.
- **Acordeón FAQ accesible (`.nc-accordion`):** filas `#272727` con `aria-expanded`, `aria-controls`, panel colapsable e icono `+` rotativo en `#FED530`.
