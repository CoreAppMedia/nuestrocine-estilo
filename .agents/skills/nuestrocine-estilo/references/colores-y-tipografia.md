# Colores, Tipografía, Radios y Efectos — Nuestro Cine MX

Valores extraídos directamente del archivo Figma **NUESTRO CINE** (página `High Fidelity`, `75:1315`).

---

## 1. Paleta de colores

### 1.1 Superficies y fondos (Dark Mode)

| Token CSS | HEX | Uso en Figma |
| :--- | :--- | :--- |
| `--nc-bg-void` | `#000000` | Barra de menú perfil, fondo superior, paradas de degradado/viñeta |
| `--nc-bg-primary` | `#1E1E1E` | Fondo base de todas las pantallas (`Primary/Dark Gray`) y texto sobre amarillo |
| `--nc-bg-surface` | `#242424` | Tarjetas de reseñas, bloques de perfil y listas |
| `--nc-bg-input` | `#272727` | Inputs de formularios (`Iniciar sesion`, `Registro`, `Ajustes perfil`) |
| `--nc-bg-elevated` | `#2E2E2E` | Contenedores elevados, paneles de suscripción y footer |
| `--nc-bg-muted` | `#3D3D3D` | Fondos de avatares circulares, botones de icono circulares |
| `--nc-border-subtle` | `#383636` | Divisores y bordes tenues de tarjetas |
| `--nc-border-dark` | `#333333` | Contenedores de iconos y controles secundarios |

### 1.2 Acentos de marca (Amarillo / Ámbar cinematográfico)

| Token CSS | HEX | Uso en Figma |
| :--- | :--- | :--- |
| `--nc-accent-yellow` | `#FED530` | `Secondary/Yellow`: botones CTA primarios, indicador activo de menú (`40×4px`), badge `SUSCRIPCIÓN` (`107×29px`, `r: 5px`), botones cuadrados de acción (`51×51px`, `r: 8px`) |
| `--nc-accent-gold` | `#FFD631` | Vectores de marca, iconos de calificación (estrellas), acentos del perfil |
| `--nc-accent-amber` | `#E3A73A` | Píldora `RENTA` (`57×25px`, `r: 21px`) |

### 1.3 Textos y etiquetas

| Token CSS | HEX / RGBA | Uso en Figma |
| :--- | :--- | :--- |
| `--nc-text-primary` | `#FFFFFF` | Títulos, etiquetas de formulario, enlace activo del menú, títulos de tarjetas |
| `--nc-text-secondary` | `#E6E6E6` | Enlaces inactivos del menú (`Largometrajes`, `Series`, etc.), sinopsis y cuerpo |
| `--nc-text-soft` | `#F3F3F3` | Etiquetas de usuario e iconos claros (`#F2F2F2`, `#FEF7FF`) |
| `--nc-text-muted` | `#B3B3B3` | Fechas (`03/02/2020`), texto de reseñas y comentarios |
| `--nc-text-subtle` | `#9A9AB0` | Placeholders de inputs (`Correo`, `Contraseña`) |
| `--nc-text-legal` | `#929292` | Notas legales/IVA (`Todos los precios tienen IVA. Cancela cuando quieras.`) |
| `--nc-text-danger-muted` | `#999999` | Enlaces secundarios de cuenta (`Cancelar suscripción`, `Suspender cuenta`, `Eliminar cuenta`) |
| `--nc-tag-bg` | `rgba(128, 128, 128, 0.40)` | Etiquetas de género/temática (`Etiqueta`, `94×24px`, `r: 3px`) |

### 1.4 Degradados (Viñetas cinematográficas)

- **Hero Banner (`Shadow` sobre `1533×909px`):**
  ```css
  --nc-grad-hero: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.66) 65%, #000000 100%);
  ```
- **Tarjetas de película (`Shadow` sobre `319×179px`):**
  ```css
  --nc-grad-card: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%);
  ```

---

## 2. Tipografía

### 2.1 Escala principal — `DM Sans`

Usar `font-feature-settings: "lnum" 1, "pnum" 1;` y `letter-spacing: 0`.

| Nivel / Rol | Peso | Tamaño / Interlineado | Ejemplo en Figma |
| :--- | :--- | :--- | :--- |
| **Display Hero** | Black / Bold (`900`/`700`) | `72px` / `96px` | `Tóxico`, `El último romántico` |
| **Título de Sección** | Black / Bold (`900`/`700`) | `48px` / `64px` | `FESTIVALES` |
| **Encabezado Carrusel / Plan** | Bold / Black (`700`/`900`) | `36px` / `42px`–`48px` | `Nominadas al Ariel 2026`, `DOQUMENTA 2026`, `Mensual` |
| **Subtítulo de Bloque** | Bold / Black (`700`/`900`) | `32px` / `32px`–`48px` | `Reparto`, `Reseñas`, `Mis listas`, `EL LUGAR MÁS PEQUEÑO` |
| **Label de Formulario / Ver más** | Black / Bold (`900`/`700`) | `24px` / `24px`–`32px` | `Correo`, `Contraseña`, `Ver más` |
| **Nombre de Reparto / Integrante** | Bold (`700`) | `20px` / `36px` | `Raúl Briones` |
| **Título de Tarjeta 16:9** | Black (`900`) | `16px` / `20px` | `Ciudad de ciegos` |
| **Nav Activo / Botón / Usuario** | Bold / Medium (`700`/`500`) | `16px` / `24px` | `Inicio`, `Entrar`, `Regístrate`, `¿Olvidaste tu contraseña?` |
| **Nav Inactivo / Cuerpo / Sinopsis** | Regular (`400`) | `16px` / `32px` | `Largometrajes`, `Cortometrajes`, sinopsis y notas |
| **Etiqueta / Metadato** | Bold (`700`) | `14px` / `24px`–`25px` | `Etiqueta`, `Dirección` |
| **Badge de Acceso** | Black (`900`), uppercase | `13px` / `130%` | `SUSCRIPCIÓN`, `RENTA` |

### 2.2 Tipografía secundaria — `Inter`

| Rol | Peso | Tamaño / Interlineado | Ejemplo en Figma |
| :--- | :--- | :--- | :--- |
| Nombre de usuario en reseña | SemiBold (`600`) | `20px` / `140%` | `Usuario` |
| Acción de detalle | Regular (`400`) | `16px` / `100%` | `Compartir` |
| Fecha de reseña | Regular (`400`) | `15px` / `140%` | `03/02/2020` |

---

## 3. Radios de borde y Sombras

| Token CSS | Valor | Uso en Figma |
| :--- | :--- | :--- |
| `--nc-radius-xs` | `3px` | Etiquetas de género (`Etiqueta` `94×24px`) |
| `--nc-radius-sm` | `5px` | Badge `SUSCRIPCIÓN` (`107×29px`) |
| `--nc-radius-md` | `8px` | Botones primarios (`431×42px`), botones de icono (`51×51px`), tarjetas |
| `--nc-radius-lg` | `12px` | Paneles elevados, tarjetas de suscripción y modales |
| `--nc-radius-pill` | `21px` / `999px` | Badge `RENTA` (`57×25px`), chips circulares |
| `--nc-shadow-sm` | `0 4px 4px rgba(0, 0, 0, 0.25)` | Elevación estándar de tarjetas y botones |
| `--nc-shadow-lg` | `-2px 5px 12.7px rgba(0, 0, 0, 0.65)` | Modales y capas flotantes sobre video |
