# Pixel-Swarm Theme Switch & Apple Light Mode Implementation Plan

> **For Antigravity:** REQUIRED SUB-SKILL: Load executing-plans to implement this plan task-by-task.

**Goal:** Recrear el switch animado de `Video Project 8.mp4` en `<canvas>` HiDPI dentro de `.site-header` e implementar el tema completo **Apple Light** (`html[data-theme="light"]`) 100% sólido y sin degradados CSS.

**Architecture:** Variables CSS reactivas por atributo `html[data-theme="light"]` en `styles.css`, control `<button id="theme-toggle-btn">` con `<canvas id="theme-toggle-canvas">` en `index.html`, y motor de partículas emparejadas Sol ↔ Luna + arco perimetral orbital + sincronización con la matriz de habilidades y `localStorage` en `app.js`.

**Tech Stack:** HTML5 `<canvas>`, CSS3 Custom Properties (Dark & Light Solid Tokens), JavaScript ES6+, Python 3 (`tests/verify_portfolio.py`).

---

### Task 1: Ampliar Suite TDD (`tests/verify_portfolio.py`)
- Verificar presencia de `theme-toggle-btn`, `theme-toggle-canvas`, reglas `html[data-theme="light"]` con tokens Apple Light (`#F5F5F7`, `#1D1D1F`), función `setupPixelThemeSwitch` en `app.js`, y cumplimiento estricto de cero degradados CSS.

### Task 2: Tokens y Reglas Apple Light + Estilos del Switch (`styles.css`)
- Definir variables `html[data-theme="light"]`, reemplazar colores oscuros fijos remanentes por variables semánticas, añadir transición suave `.theme-transitioning` y estilizar `.theme-toggle-btn` / `.theme-toggle-canvas`.

### Task 3: Integrar el Switch en `index.html`
- Insertar `<button id="theme-toggle-btn">` con `<canvas id="theme-toggle-canvas">` en `.header-actions` (visible en escritorio y móvil) y acción en el drawer móvil.

### Task 4: Motor `<canvas>` de Enjambre Sol ↔ Luna y Sincronización de Tema (`app.js`)
- Implementar `setupPixelThemeSwitch()`, persistencia en `localStorage` (por defecto `dark`), acción rápida en Spotlight (`Ctrl+K`) y soporte de modo claro en `setupSkillPixelMatrix()`.

### Task 5: Verificación, Simulación Runtime y Commit
- Ejecutar `python tests/verify_portfolio.py`, `node --check app.js`, limpiar `scratch/video8_frames` y hacer commit en `feat/apple-dark-portfolio`.
