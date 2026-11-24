# Apple Pro Interactive Portfolio Upgrade Implementation Plan

> **For Antigravity:** REQUIRED SUB-SKILL: Load executing-plans to implement this plan task-by-task.

**Goal:** Elevar el portafolio web en `c:\Users\rozoj\Documents\HV` a una experiencia interactiva Apple Pro Dark 100% monocromática y sólida (cero degradados, cero iconos de IA) con coreografía de scroll, Inspector Técnico en el Hero, Spotlight (`Ctrl+K`), tarjetas con pestañas internas, timeline progresivo, menú móvil y copiado en 1 clic con toast.

**Architecture:** Evolución sobre la arquitectura estática sin dependencias (`index.html`, `styles.css`, `app.js`). Todo el movimiento se gobierna con propiedades aceleradas por GPU (`transform`, `opacity`), `IntersectionObserver` y `requestAnimationFrame`, respetando `prefers-reduced-motion`.

**Tech Stack:** HTML5 semántico, CSS3 (Custom Properties, Grid, Flexbox, `@keyframes`), JavaScript ES6+ Vanilla, Python 3 (`tests/verify_portfolio.py`).

---

### Task 1: Ampliar Suite de Verificación Automatizada (TDD)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`

**Step 1: Update failing assertions**
Agregar validaciones en `tests/verify_portfolio.py` para:
1. Cero degradados (`linear-gradient`, `radial-gradient`, `conic-gradient`) en `styles.css` e `index.html`.
2. Cero backticks crudos (`` `palabra` ``) visibles en texto de `index.html`.
3. Presencia de los nuevos componentes interactivos en `index.html`:
   - `reading-progress` (barra de progreso en header)
   - `hero-inspector` (panel interactivo del Hero)
   - `spotlight-modal` (paleta de comandos `Ctrl+K`)
   - `mobile-nav-drawer` (navegación móvil)
   - `toast-notification` (notificación flotante de copiado)
   - `experience-timeline` (línea de tiempo progresiva)
   - `project-card-tabs` (pestañas internas por tarjeta de proyecto)
4. Presencia de curvas de animación y `prefers-reduced-motion` en `styles.css`.

**Step 2: Run test to verify failure**
Run: `python c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`
Expected: FAIL reportando componentes faltantes y backticks crudos en `index.html`.

---

### Task 2: Sistema de Estilos Apple Pro Interactivo (`styles.css`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\styles.css`

**Step 1: Implement styles & motion tokens**
- Definir `--ease-apple: cubic-bezier(0.16, 1, 0.3, 1)` y tokens de movimiento.
- Añadir estilos para barra de progreso de lectura, Scroll Spy activo, botón `⌘K`, drawer móvil responsive (`< 960px`), Hero de 2 columnas con ventana de Inspector macOS, píldora deslizante en *Segmented Control*, pestañas internas de proyecto, timeline progresivo en Experiencia, Spotlight modal, modal técnico animado, bloques `<code>` inline y Toast flotante.
- Garantizar cero degradados y añadir bloque `@media (prefers-reduced-motion: reduce)`.

---

### Task 3: Estructura Semántica Interactiva (`index.html`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\index.html`

**Step 1: Upgrade HTML markup**
- Añadir barra de progreso de lectura, botón `⌘K` y menú móvil desplegable en el `<header>`.
- Convertir el Hero en grid de 2 columnas con el **Inspector Técnico Interactivo** (`Perfil`, `Datos & DIAN`, `Stack`, `COPNIA`).
- Eliminar el input `USUARIO GITHUB:` visible de la barra principal de proyectos y reemplazar los filtros por un *Segmented Control* con indicador deslizante.
- Añadir pestañas interactivas (`Resumen` · `Arquitectura` · `Árbol`) en cada una de las 5 tarjetas principales de proyectos y botones de copiado rápido en correo, teléfono, COPNIA y rutas de repositorios.
- Reemplazar todos los backticks crudos por etiquetas `<code>`.
- Estructurar `#experiencia` con `experience-timeline` y rail progresivo.
- Añadir los contenedores de `spotlight-modal` y `toast-notification`.

---

### Task 4: Motor de Interacción y Animaciones (`app.js`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\app.js`

**Step 1: Implement interactive modules**
- `setupScrollReveal()`: `IntersectionObserver` con retardo escalonado y fallback seguro.
- `setupMetricCounters()`: conteo animado suave de `07` y `99.0%`.
- `setupReadingProgressAndScrollSpy()`: barra de progreso del header, resaltado de enlace activo y llenado progresivo del rail de `#experiencia`.
- `setupHeroInspector()`: cambio fluido entre las 4 pestañas del Inspector con indicador deslizante.
- `setupSegmentedFilters()`: píldora deslizante calculada con `offsetLeft`/`offsetWidth` + animación suave de filtrado.
- `setupProjectCardTabs()`: conmutación animada de `Resumen / Arquitectura / Árbol` dentro de cada proyecto.
- `setupSpotlight()`: paleta de comandos `Ctrl+K` / `⌘K` con búsqueda instantánea, navegación por teclado y ejecución de acciones.
- `setupCopyToClipboard()` + `showToast()`: copiado al portapapeles con confirmación visual flotante.
- `setupMobileMenu()`: apertura/cierre accesible del menú móvil.
- Mover la edición del usuario de GitHub dentro del modal `github-guide` y renderizar `<code>` reales en los `highlights` del modal (sin backticks crudos).

---

### Task 5: Verificación Automatizada, Inspección Visual y Commit

**Step 1: Run verification test suite**
Run: `python c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`
Expected: `[PASS] All portfolio design, content, and security checks passed.`

**Step 2: Visual verification in browser**
Servir `c:\Users\rozoj\Documents\HV` localmente y verificar visualmente desktop, interacciones (Inspector, Spotlight `Ctrl+K`, pestañas de proyecto, filtros, toast) y vista móvil.

**Step 3: Commit**
```bash
git add .
git commit -m "feat: upgrade portfolio with Apple Pro interactive motion, inspector, spotlight, and tabs"
```
