# Tracker de hábitos 2027

Interfaz inicial para siete calendarios mensuales independientes, con diseño pastel minimalista.

## Estado actual
- Incluye la estructura visual y navegación entre meses.
- Los objetivos semanales están definidos como valores iniciales editables en `app.js`.
- No está conectada a Notion todavía.
- Los cuadrados no se pueden marcar manualmente: la intención es que reflejen los checkboxes reales de Notion.
- `worker.js` es un esqueleto de backend, no una integración terminada.

## Publicación
1. Sube `index.html`, `styles.css`, `app.js` y `README.md` al repositorio público `Tracker`.
2. Activa GitHub Pages desde Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
3. La web mostrará la interfaz inicial. No mostrará datos reales de Notion hasta completar y desplegar el backend.

## Seguridad
No publiques nunca el token de integración de Notion en este repositorio ni en `app.js`.
