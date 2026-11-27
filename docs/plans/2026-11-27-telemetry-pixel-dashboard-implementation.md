# Engineering & Data Pixel Telemetry Dashboard Implementation Plan

> **For Antigravity:** REQUIRED SUB-SKILL: Load executing-plans to implement this plan task-by-task.

**Goal:** Reordenar la jerarquía de perfil a `1º Desarrollador Full Stack · 2º Analista de Datos` e integrar la consola interactiva `#telemetria` basada en el motor de micro-píxeles `<canvas>` (4 KPIs con sparklines, gráfico apilado de 12 columnas con crosshair y partículas, y pipeline de paquetes en vivo).

**Architecture:** Extensión limpia sobre `index.html`, `styles.css` y `app.js` sin dependencias externas, cero degradados CSS, soporte completo de Modo Oscuro / Modo Claro (`html[data-theme="light"]`), pausa automática fuera de pantalla (`IntersectionObserver`) y `prefers-reduced-motion`.

**Tech Stack:** HTML5 `<canvas>` HiDPI, CSS3 Custom Properties, JavaScript ES6+, Python 3 (`tests/verify_portfolio.py`).

---

### Task 1: Actualizar Suite TDD (`tests/verify_portfolio.py`)
- Verificar presencia de `#telemetria`, `telemetry-dashboard`, `telemetry-main-canvas`, `telemetry-pipeline-canvas`, `kpi-spark-canvas`, `telemetry-burst-btn`, `setupTelemetryDashboard` y titular Dev-first.

### Task 2: Estilos Sólidos del Dashboard (`styles.css`)
- Añadir layout responsive para `.telemetry-dashboard`, `.telemetry-kpi-grid` (4 columnas -> 2 -> 1), `.telemetry-chart-panel`, `.telemetry-pipeline-panel` y `.pipeline-stage-grid` usando exclusivamente variables semánticas compatibles con Modo Oscuro y Modo Claro.

### Task 3: Jerarquía Dev-First y Sección `#telemetria` (`index.html`)
- Actualizar Hero, Inspector inicial, enlaces de navegación (`Telemetría`), orden del Bento Grid en `#capacidades` e insertar la sección `#telemetria` con sus controles, 4 KPIs, gráfico principal y monitor de pipeline.

### Task 4: Motor `<canvas>` del Dashboard (`app.js`)
- Implementar `TELEMETRY_MODES` (`dev` y `data`) y `setupTelemetryDashboard()` con:
  - Píldora deslizante de modo + transición de alturas con partículas ascendentes.
  - 4 mini-motores de sparklines en micro-píxeles.
  - Gráfico apilado de 12 columnas con olas 2D internas y mira vertical (*crosshair*) interactiva.
  - Carril de pipeline con paquetes viajeros continuos, ráfaga bajo demanda (`▸ Simular Carga en Vivo`) y encendido secuencial de los 4 nodos.
- Actualizar Scroll Spy (`setupScrollTelemetry`) y acciones de Spotlight (`Ctrl+K`).

### Task 5: Verificación Automatizada, Simulación Node y Commit
- Ejecutar `python tests/verify_portfolio.py`, `node --check app.js` y simulación en Node VM verificando cero errores y renderizado dinámico en ambos modos (`dev` y `data`), seguido de commit.
