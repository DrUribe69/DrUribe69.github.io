# Consola Interactiva "Engineering & Data Telemetry" + Jerarquía Dev-First — Documento de Diseño

**Fecha:** 2026-11-27  
**Autor:** Ing. Johan Snayder Rozo Peña (COPNIA 151122-0825179 STD)  
**Estado:** Aprobado (Enfoque A)  

---

## 1. Jerarquía de Identidad Profesional (1º Desarrollador · 2º Analista de Datos)

1. **Hero Principal (`#inicio`):**
   - Píldora principal: `DESARROLLADOR FULL STACK · ANALISTA DE DATOS`.
   - Titular ejecutivo: *"Desarrollo de software Full Stack, sistemas transaccionales y analítica de datos."*
   - Apertura narrativa liderada por ingeniería de software (`Python, Django, DRF, FastAPI, Vue 3, TypeScript, React, LangChain`), articulada con ingeniería y análisis de datos (`SQL, PostgreSQL, Pandas ETL, Power BI, Tableau`).
2. **Bento Grid (`#capacidades`):**
   - Orden actualizado: `01 · Desarrollo de Software Full Stack`, `02 · Automatización, Infraestructura y Flujos LLM`, `03 · Ingeniería y Análisis de Datos`, `04 · Interoperabilidad y Normativa`.

---

## 2. Arquitectura del Dashboard en Matriz de Micro-Píxeles (`#telemetria`)

Construido bajo el mismo lenguaje visual de hardware en `<canvas>` Retina (`3.6px × 3.6px`, olas 2D en tiempo real, puntos viajeros, bordes finos de `1px`, cero degradados CSS y compatibilidad total Oscuro / Claro):

1. **Barra de Control Superior:**
   - *Segmented Control* con píldora deslizante:
     - `01 · Vista Desarrollador (Sistemas & APIs)` *(activa por defecto)*
     - `02 · Vista Analista de Datos (ETL, SQL & KPIs)`
   - Botón interactivo `▸ Simular Carga en Vivo` que inyecta una ráfaga de paquetes en el pipeline y agita las métricas en tiempo real.
2. **Fila de 4 Tarjetas KPI con *Sparklines* en Matriz de Píxeles (`.kpi-spark-canvas`):**
   - Cada tarjeta renderiza su propio mini-canvas de `8 filas` de micro-píxeles encendiendo una curva viva con cresta luminosa viajera.
3. **Gráfico Principal Multicapa con Mira Interactiva (`#telemetry-main-canvas`):**
   - Matriz de `12 columnas` apiladas en 3 capas cromáticas con olas internas 2D continuas y partículas cuadradas ascendentes al alternar entre *Vista Desarrollador* y *Vista Analista de Datos*.
   - *Crosshair* interactivo al mover el cursor (o tocar en móvil) que resalta la columna seleccionada, atenúa el resto y muestra el desglose exacto de las 3 capas en la barra de estado del gráfico.
4. **Monitor de Pipeline en Tiempo Real (`#telemetry-pipeline-canvas` + 4 Nodos):**
   - Carril horizontal de micro-píxeles conectando 4 etapas arquitectónicas por donde viajan paquetes luminosos continuos y ráfagas intensas al pulsar `▸ Simular Carga en Vivo`, iluminando secuencialmente cada nodo al paso de los datos.
