# Switch Animado de Tema (Oscuro / Claro) por Enjambre de Píxeles — Documento de Diseño

**Fecha:** 2026-11-27  
**Autor:** Ing. Johan Snayder Rozo Peña (COPNIA 151122-0825179 STD)  
**Estado:** Aprobado  
**Referencia Visual:** `Video Project 8.mp4` (123 fotogramas analizados cada `50 ms` a `20 fps` mediante la skill `video-frame-animation`)

---

## 1. Objetivo

Integrar en la cabecera del portafolio el interruptor interactivo de tema (Modo Oscuro ↔ Modo Claro) recreado fielmente desde `Video Project 8.mp4`, acompañado de un sistema completo de color **Apple Light** 100% sólido (cero degradados CSS) para los visitantes que prefieran leer la Hoja de Vida en fondo claro, conservando el **Modo Oscuro** como vista predeterminada.

---

## 2. Especificación de Movimiento (`Video Project 8.mp4` · `50 ms`)

1. **Pista y Botón Deslizante (*Squircle*):**
   - **Modo Oscuro (`data-theme="dark"`):** Pista profunda `#0A0B0E` (borde `#24252B`) con botón a la izquierda en grafito `#262832` y borde especular sutil.
   - **Modo Claro (`data-theme="light"`):** Pista cerámica `#ECECE9` (borde `#D2D2CE`) con botón a la derecha en marfil `#F7F6F2`.
2. **Morfosis por Enjambre de Micro-Píxeles (`~52` celdas, `520 ms`):**
   - **Glifo Oscuro:** Luna creciente pixelada en blanco puro (`#FFFFFF`), cara oculta con entramado *checkerboard* translúcido y 3 estrellas pixeladas.
   - **Glifo Claro:** Sol pixelado en carbón (`#2C2C30`) con núcleo redondeado `6×6` y 8 rayos cardinales y diagonales.
   - **Transición:** Durante el desplazamiento, los 52 micro-píxeles se dispersan en una nube turbulenta con vórtice (`sin(t · π)`) cambiando de color y se reensamblan con precisión exacta en la cuadrícula destino.
3. **Arco Luminoso Perimetral Orbital:**
   - Arco neón de `~120°` en el perímetro exterior del botón: azul lunar (`#8DA2FB`) abajo-izquierda en modo oscuro → blanco puro (`#FFFFFF`) en el cruce central → ámbar solar (`#F6C445`) arriba-derecha en modo claro, con seguimiento suave hacia el ángulo del cursor en hover.
4. **Sistema Completo Apple Light (`html[data-theme="light"]`):**
   - Fondo primario `#F5F5F7`, tarjetas blancas sólidas `#FFFFFF`, superficies elevadas `#ECECEE`, bordes `1px solid #D2D2D7`, texto primario `#1D1D1F` y adaptación automática del `<canvas>` de la matriz de habilidades a pista clara `#EFEFF4`.
