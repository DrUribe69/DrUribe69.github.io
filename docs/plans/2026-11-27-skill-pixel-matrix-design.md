# Analizador Interactivo de Habilidades en Matriz de Píxeles — Documento de Diseño

**Fecha:** 2026-11-27  
**Autor:** Ing. Johan Snayder Rozo Peña (COPNIA 151122-0825179 STD)  
**Estado:** Aprobado (con ajuste: exclusión de DIAN/RIPS de los bloques, usando 9 tecnologías puras de software y datos)  
**Referencia Visual:** `Video Project 7.mp4` (185 fotogramas analizados cada 100 ms con FFmpeg)

---

## 1. Objetivo

Recrear en la sección `#capacidades` del portafolio la tarjeta interactiva de matriz de micro-píxeles observada en `Video Project 7.mp4`, adaptada para visualizar el dominio técnico en **9 lenguajes, frameworks y herramientas clave** sin incluir normativas regulatorias (DIAN/RIPS) como bloques.

---

## 2. Los 9 Recuadros de Habilidades (`SKILL_MATRIX_ITEMS`)

| Código | Nombre | Color Hex | Nivel | Peso Visual | Resumen Técnico |
|---|---|---|---|---|---|
| `PY` | Python | `#4A8FE7` | `96%` | `16` | Automatización, pipelines ETL con Pandas, scripting corporativo y backends. |
| `DJ` | Django & DRF | `#52C465` | `94%` | `13` | Sistemas POS transaccionales, ERPs administrativos, seguridad y APIs REST. |
| `SQL` | SQL & PostgreSQL | `#D9579F` | `95%` | `12` | Modelado relacional, consultas complejas, optimización en SQL Server y MySQL. |
| `JS` | JavaScript & TS | `#8B5CF6` | `90%` | `10` | Desarrollo moderno ES6+, tipado estático con TypeScript y servicios Node.js. |
| `VUE` | Vue 3 & React | `#4BC0D9` | `89%` | `10` | SPAs reactivas con Composition API, Vite, Pinia y estilizado en Tailwind CSS. |
| `API` | FastAPI & REST | `#E5B842` | `87%` | `7` | Microservicios asíncronos, integración de pasarelas de pago, webhooks y bots. |
| `BI` | Power BI & ETL | `#A1A1AA` | `91%` | `7` | Tableros ejecutivos interactivos, Tableau y transformación analítica de datos. |
| `IA` | LangChain & RAG | `#E68A3E` | `86%` | `6` | Cadenas LCEL, LangGraph, salidas estructuradas con Pydantic y motores RAG. |
| `OPS` | Docker & Git | `#E05252` | `85%` | `5` | Control de versiones en GitHub, contenedores, builds portables y backups. |

---

## 3. Coreografía y Mecánicas Interactivas

1. **Matriz `<canvas>` Retina (`devicePixelRatio`):**
   - Pista horizontal redondeada sobre fondo `#0B0B0D` con cuadrícula completa de micro-puntos cuadrados (`#19191D` en celdas libres y patrón tipo *halftone* vivo con borde perimetral de `1px` en celdas activas).
   - Etiquetas monoespaciadas (`PY`, `DJ`, `SQL`, `JS`, `VUE`, `API`, `BI`, `IA`, `OPS`) nítidas sobre cada segmento activo.
2. **Barrido `↻ Re-escanear` (`Rescan`):**
   - Se activa automáticamente al entrar en pantalla (`IntersectionObserver`) y manualmente desde el botón superior derecho.
   - Colapsa brevemente y barre de izquierda a derecha con frente incandescente blanco (`#FFFFFF`), ciclando rutas reales de repositorios en monoespaciado e incrementando los porcentajes en tiempo real.
3. **Desintegración de Partículas Hacia Arriba (Filtros de Enfoque en Footer):**
   - Botones inferiores (`Aislar Backend & Datos`, `Aislar Frontend & IA`, `Restaurar Stack`) que contraen los bloques excluidos encendiendo un borde vertical blanco y emitiendo partículas cuadradas de píxeles flotando hacia arriba mientras los recuadros restantes se compactan a la izquierda.
4. **Spotlight Bidireccional (Canvas ↔ Grilla `3×3`):**
   - Pasar el cursor o enfocar cualquier recuadro del canvas o cualquier botón de la grilla `3×3` atenúa los otros 8 bloques (`~24%` de opacidad), ilumina el bloque activo, resalta su píldora en la grilla `3×3` y muestra su descripción en la línea superior de estado.
