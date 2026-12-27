# Nuestro Cine MX — Sistema de Diseño y Skill (`nuestrocine-estilo`)

Guía maestra de diseño, librería CSS/JS reutilizable, portal de documentación interactivo (estructura espejo de `snd.gob.mx`) y skill de Antigravity extraída de las 38 pantallas *High Fidelity* de **NUESTRO CINE** en Figma.

## Contenido del repositorio

- `portal-guia/` — Portal web de documentación completo (**Inicio**, **Comenzar**, **Estilos**, **Componentes** y **Plantillas**) con logotipo oficial, bloques de código copiables y buscador global.
- `index.html`, `reproduccion.html`, `acceso.html`, `perfil.html` + `assets/` — 4 vistas demo interactivas completas (*Home*, *Reproducción*, *Acceso* y *Perfil/Suscripciones*).
- `.agents/skills/nuestrocine-estilo/` — Skill completa lista para descubrimiento automático en Antigravity.
- `nuestrocine-estilo-skill.zip` — Paquete portátil comprimido de la skill.
- `PLAN_GUIA_NUESTROCINE.md` — Plan de arquitectura y documentación del proyecto.

## Instalar la skill en otro proyecto

### Opción 1: Desde este repositorio (clonando o actualizando)
```bash
git clone https://github.com/coreappmedia/nuestrocine-estilo.git /tmp/nuestrocine-estilo
mkdir -p .agents/skills
cp -R /tmp/nuestrocine-estilo/.agents/skills/nuestrocine-estilo .agents/skills/
```

### Opción 2: Desde el paquete `.zip`
```bash
mkdir -p .agents/skills
unzip nuestrocine-estilo-skill.zip -d .agents/skills/
```

## Vista previa local del portal guía

```bash
python3 -m http.server 8767
# Abrir http://localhost:8767/portal-guia/index.html
```
