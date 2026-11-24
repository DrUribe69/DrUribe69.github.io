# Mejora Interactiva "Apple Pro Dark" — Documento de Diseño

**Fecha:** 2026-11-24  
**Autor:** Ing. Johan Snayder Rozo Peña (COPNIA 151122-0825179 STD)  
**Estado:** Aprobado  
**Enfoque Seleccionado:** Enfoque B — Apple Pro Interactivo (100% Monocromático Sólido, Cero Degradados, Cero Iconos de IA)

---

## 1. Objetivo

Transformar el portafolio web en `c:\Users\rozoj\Documents\HV` de un diseño estático a una experiencia interactiva de precisión industrial estilo Apple Pro, manteniendo estrictamente la paleta sólida monocromática (`#000000`, `#0A0A0C`, `#111111`, `#161617`, `#1C1C1E`, `#F5F5F7`, `#86868B` y `#30D158` únicamente para el indicador COPNIA vigente), cero degradados y cero iconos de IA.

---

## 2. Sistema de Movimiento Calibrado

- **Curva principal:** `--ease-apple: cubic-bezier(0.16, 1, 0.3, 1)` para revelaciones y transiciones espaciales; `--ease-micro: cubic-bezier(0.25, 0.1, 0.25, 1)` para hover y estados de botones.
- **Scroll Reveal escalonado:** Elementos marcados con `[data-reveal]` inician desplazados `20px` hacia abajo con `opacity: 0` y transicionan a su posición final cuando el `IntersectionObserver` detecta su entrada en viewport, aplicando retardos incrementales (`data-delay`) por tarjeta.
- **Contadores numéricos:** Las métricas cuantitativas del Hero (`07` proyectos, `99.0%` continuidad operativa) se animan progresivamente con `requestAnimationFrame` al hacerse visibles.
- **Micro-física táctil:** Elevación sutil (`translateY(-3px)`) y realce de borde (`#242426 → #48484A`) en hover; compresión táctil (`scale(0.985)`) en `:active`; desplazamiento de flechas tipográficas (`→`).
- **Accesibilidad:** `@media (prefers-reduced-motion: reduce)` elimina desplazamientos y duraciones para usuarios con reducción de movimiento activa en el sistema operativo.

---

## 3. Componentes Interactivos

1. **Header Inteligente + Barra de Progreso + Menú Móvil:**
   - Línea sólida de `2px` (`#F5F5F7`) en la base del header escalada con `transform: scaleX(...)` según el porcentaje de scroll del documento.
   - *Scroll Spy* con indicador inferior sólido en el enlace de navegación activo.
   - Botón `⌘K / Ctrl+K` para abrir Spotlight y botón hamburguesa minimalista con panel desplegable en viewports `< 960px`.
2. **Hero en 2 Columnas + Inspector de Sistema Interactivo:**
   - Columna izquierda: metadatos, titular, resumen ejecutivo y botones de acción.
   - Columna derecha: ventana sólida estilo inspector macOS (`#0A0A0C` / `#111111`, borde `1px solid #242426`) con 4 pestañas interactivas con indicador deslizante (`Perfil`, `Datos & DIAN`, `Stack`, `COPNIA`) y acciones de copiado rápido.
3. **Paleta de Comandos Spotlight (`Ctrl+K` / `⌘K`):**
   - Modal centrado con entrada por teclado, filtrado en tiempo real, navegación con `ArrowUp` / `ArrowDown` / `Enter` / `Escape` para navegar secciones, abrir especificaciones de proyectos, copiar datos de contacto/COPNIA y abrir ajustes de GitHub.
4. **Proyectos con Segmented Control Deslizante y Pestañas Internas:**
   - Control segmentado con píldora de fondo móvil (`transform: translateX(...)`) que anima la transición entre categorías (`Todos`, `POS & ERP`, `E-Commerce & Web`, `Datos & RAG`).
   - Pestañas internas por tarjeta de proyecto (`Resumen`, `Arquitectura`, `Árbol`) con transición suave de panel, complementadas por el modal ampliado con animación de entrada/salida (`opacity` + `scale`) y bloqueo de scroll del fondo.
   - Configuración del usuario de GitHub trasladada al modal `"Estado y Configuración GitHub"` para mantener la interfaz de proyectos 100% limpia de cara a reclutadores.
5. **Timeline Progresivo de Experiencia y Toast de Copiado:**
   - Rail vertical de `2px` en `#242426` con línea de progreso sólida `#F5F5F7` que se llena al hacer scroll por `#experiencia`, iluminando el nodo de cada cargo.
   - Copiado en 1 clic con notificación flotante sólida estilo macOS (`#161617`, borde `1px solid #3A3A3C`) para correo, teléfono, matrícula COPNIA y rutas de repositorios.

---

## 4. Saneamiento Técnico y Verificación

- Sustituir todos los backticks crudos (`` `...` ``) en `index.html` y `app.js` por etiquetas `<code>` con estilo monoespaciado limpio.
- Ampliar `tests/verify_portfolio.py` para verificar ausencia de degradados, ausencia de backticks crudos en HTML/JS renderizado, existencia de los componentes interactivos (Hero Inspector, Spotlight, Toast, Mobile Menu, Timeline, Project Tabs) y privacidad de terceros.
- Verificación visual real en navegador para comprobar renderizado, contrastes, animaciones y comportamiento responsive.
