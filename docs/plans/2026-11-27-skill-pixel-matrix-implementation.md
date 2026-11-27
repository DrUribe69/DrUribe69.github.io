# Skill Pixel-Matrix Analyzer Implementation Plan

> **For Antigravity:** REQUIRED SUB-SKILL: Load executing-plans to implement this plan task-by-task.

**Goal:** Integrar en `#capacidades` un analizador interactivo de habilidades basado en matriz de píxeles `<canvas>` fiel a `Video Project 7.mp4`, representando 9 tecnologías clave (`PY`, `DJ`, `SQL`, `JS`, `VUE`, `API`, `BI`, `IA`, `OPS`) sin incluir normativas DIAN/RIPS.

**Architecture:** Componente autocontenido en HTML5 (`index.html`), estilos sólidos sin degradados CSS (`styles.css`) y motor de renderizado 2D a 60fps con soporte HiDPI, sistema de partículas ascendentes, barrido de escaneo y spotlight bidireccional (`app.js`).

**Tech Stack:** HTML5 `<canvas>`, CSS3 (Solid Apple Dark UI), JavaScript ES6+ (`requestAnimationFrame`, `ResizeObserver`, `IntersectionObserver`), Python 3 (`tests/verify_portfolio.py`).

---

### Task 1: Actualizar `.gitignore` y Suite TDD (`tests/verify_portfolio.py`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\.gitignore`
- Modify: `c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`

**Step 1:** Ignorar `*.mp4` en `.gitignore` y añadir validaciones en `tests/verify_portfolio.py` para `skill-matrix-card`, `skill-matrix-canvas`, `matrix-legend-grid`, `matrix-rescan-btn`, presencia de las 9 habilidades (`Python`, `Django & DRF`, `JavaScript & TS`, etc.) y ausencia de `DIAN` dentro de `SKILL_MATRIX_ITEMS`.

---

### Task 2: Estilos Sólidos de la Tarjeta de Matriz (`styles.css`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\styles.css`

**Step 1:** Añadir estilos para `.skill-matrix-card`, cabecera tabular `.matrix-header`, botón `.matrix-rescan-btn` con giro de icono en estado `.is-scanning`, línea dinámica `.matrix-status-line`, contenedor `.matrix-canvas-wrap`, grilla `.matrix-legend-grid` (`3×3` responsive) y `.matrix-footer` con botones de aislamiento, manteniendo cero degradados CSS.

---

### Task 3: Marcado HTML en `#capacidades` (`index.html`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\index.html`

**Step 1:** Insertar el bloque `#skill-matrix-card` en `#capacidades` justo antes de `.bento-grid`, con cabecera métrica, botón `Re-escanear`, línea de estado, `<canvas id="skill-matrix-canvas">`, contenedor `#matrix-legend-grid` y pie de acciones interactivas.

---

### Task 4: Motor Canvas de Micro-Píxeles, Partículas y Escaneo (`app.js`)

**Files:**
- Modify: `c:\Users\rozoj\Documents\HV\app.js`

**Step 1:** Implementar `SKILL_MATRIX_ITEMS` (las 9 tecnologías aprobadas) y `setupSkillPixelMatrix()` con:
- Escala HiDPI automática (`ResizeObserver`).
- Patrón determinista *halftone* por celda + micro-brillo suave y borde de `1px` por recuadro + etiquetas `PY`, `DJ`, `SQL`, `JS`, `VUE`, `API`, `BI`, `IA`, `OPS`.
- Animación `Rescan` con frente blanco incandescente y rutas reales de repositorios.
- Sistema de partículas ascendentes y borde láser blanco al filtrar perfiles (`all`, `backend-data`, `frontend-ai`).
- Spotlight bidireccional entre el `<canvas>` y la grilla `3×3`.

---

### Task 5: Verificación, Sintaxis JS y Commit

**Step 1:** Ejecutar `python tests/verify_portfolio.py` y `node --check app.js`, verificar código de salida `0` y realizar commit en `feat/apple-dark-portfolio`.
