# Festival Onda 2026

Landing page de una sola página para el **Festival Onda 2026** (20—22 de noviembre, Parc de la Marea, Barcelona): cartel, horarios, entradas, cómo llegar y preguntas frecuentes.

Construida con HTML, CSS y JavaScript vanilla, sin frameworks, sin dependencias y sin paso de compilación.

## Características

- **Hero con cuenta atrás** en vivo hasta el inicio del festival.
- **Cartel** con cabezas de cartel y artistas.
- **Horarios** por día en pestañas accesibles (dos escenarios).
- **Entradas**: abonos y precios.
- **Cómo llegar**: ubicación y transporte.
- **FAQ** tipo acordeón (solo una pregunta abierta a la vez).
- **Newsletter** y menú móvil.
- Animaciones de aparición al hacer scroll, con soporte para `prefers-reduced-motion`.
- Diseño responsive y estilos pensados para accesibilidad (skip link, foco visible, contraste).

## Estructura

```
index.html   Marcado y contenido de todas las secciones
styles.css   Sistema visual completo (tema oscuro, tipografía, layout responsive)
main.js      Interacciones: cuenta atrás, pestañas, menú móvil, FAQ, newsletter, scroll
```

## Ver en local

Al ser archivos estáticos puedes abrir `index.html` directamente, o servir la carpeta:

```bash
python3 -m http.server 8080
```

Luego abre <http://localhost:8080>.

## Publicar en GitHub Pages

El repositorio ya está listo para servirse desde la rama `main`:

1. Ve a **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera la URL que asigna GitHub.

## Licencia

Proyecto académico / de portafolio. Todos los derechos reservados.
