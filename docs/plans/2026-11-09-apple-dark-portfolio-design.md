# Portafolio Web "Apple Pro Dark" & Sanitización de Repositorios — Documento de Diseño

**Fecha:** 2026-11-09  
**Autor:** Ing. Johan Snayder Rozo Peña (COPNIA 151122-0825179 STD)  
**Estado:** Aprobado  
**Enfoque Seleccionado:** Enfoque A — Web Estática de Alta Precisión (HTML5 Semántico + CSS Puro Sistema Apple + JS Vanilla Modular) + Repositorios Limpios Independientes en GitHub

---

## 1. Objetivo General

Construir un portafolio web profesional con estética industrial oscura inspirada en Apple Pro (`#000000` puro, planos sólidos `#111111` / `#161617`, bordes de `1px solid #242426`, cero degradados, cero iconos genéricos de IA) que presente la trayectoria del Ing. Johan Snayder Rozo Peña en Ingeniería de Datos, Interoperabilidad (DIAN/MinSalud) y Desarrollo Full Stack e IA, enlazando directamente a los repositorios limpios y documentados de sus proyectos en GitHub.

---

## 2. Sistema de Diseño Visual ("Apple Pro Dark")

### 2.1 Paleta de Colores Sólida (Sin Degradados)
| Token CSS | Valor Hex | Uso |
|---|---|---|
| `--bg-primary` | `#000000` | Fondo base absoluto de la página |
| `--bg-surface` | `#111111` | Tarjetas Bento, paneles de proyectos y bloques de experiencia |
| `--bg-surface-hover` | `#161617` | Estado interactivo en tarjetas y filas técnicas |
| `--bg-elevated` | `#1C1C1E` | Etiquetas técnicas (pills) y botones secundarios |
| `--border-subtle` | `#242426` | Bordes estructurales de `1px solid` |
| `--border-focus` | `#3A3A3C` | Bordes activos en estado `:hover` / `:focus` |
| `--text-primary` | `#F5F5F7` | Titulares, nombres de proyectos y texto principal |
| `--text-secondary` | `#86868B` | Descripciones técnicas, subtítulos y contexto |
| `--text-muted` | `#6E6E73` | Metadatos, fechas y numeración de secciones |
| `--accent-solid` | `#F5F5F7` | Botones primarios sólidos (fondo `#F5F5F7`, texto `#000000`) |

### 2.2 Tipografía
- **Sans-Serif Principal (Apple System Stack):**
  `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif`
  - Titulares Hero: `clamp(2.5rem, 5.5vw, 4.5rem)`, peso `600`, `letter-spacing: -0.035em`, `line-height: 1.06`.
  - Titulares de Sección: `clamp(1.75rem, 3.5vw, 2.75rem)`, peso `600`, `letter-spacing: -0.025em`.
- **Monoespaciada Técnica:**
  `"SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
  - Usada exclusivamente para matrículas (`COPNIA 151122-0825179 STD`), índices (`01`–`05`), stacks y rutas de repositorios.

### 2.3 Reglas Estrictas de Estilo
1. **Cero `linear-gradient` o `radial-gradient`:** Ningún fondo, texto ni borde usará degradados.
2. **Cero iconos de IA:** Prohibidos emojis de robots, chispas (`✨`), cerebros o vectores decorativos genéricos.
3. **Geometría de Precisión:** Radios de borde consistentes (`12px` en tarjetas internas, `16px` en contenedores Bento) y grillas CSS con separación uniforme (`16px` / `24px`).

---

## 3. Arquitectura de Contenido y Secciones

1. **Header Fijo (`nav`):**
   - Identidad: `JOHAN ROZO` + badge técnico `COPNIA 151122-0825179 STD`.
   - Navegación: `Proyectos`, `Capacidades`, `Experiencia`, `Credenciales`, `Contacto` + botón directo a GitHub.
2. **Hero Ejecutivo (`#inicio`):**
   - Kicker monoespaciado: `INGENIERO DE SISTEMAS · DATOS · INTEROPERABILIDAD · FULL STACK`.
   - Titular principal: *"Ingeniería de datos, sistemas transaccionales y software a escala."*
   - Resumen ejecutivo enfocado en el sector salud (ETL, RIPS MinSalud, XML UBL 2.1 DIAN), sector financiero/estatal (proyectos asociados a IBM para Banco AV Villas, Fiscalía General de la Nación y Superintendencia de Notariado y Registro) y desarrollo Full Stack (Python, Django, FastAPI, Vue 3, LangChain).
   - Acciones: `Explorar Proyectos`, `Verificar COPNIA`, `Contactar`.
3. **Bento Grid de Especificaciones Técnicas (`#capacidades`):**
   - 4 bloques sólidos estructurados como hoja de especificaciones de hardware Apple:
     - `01 / INGENIERÍA Y ANÁLISIS DE DATOS`: SQL, PostgreSQL, SQL Server, MySQL, Python (Pandas / ETL), Power BI, Tableau.
     - `02 / INTEROPERABILIDAD Y NORMATIVA`: Estándar XML UBL 2.1 (Facturación Electrónica DIAN), JSON RIPS (MinSalud), HCE, APIs REST/SOAP.
     - `03 / ARQUITECTURA FULL STACK`: Python (Django, FastAPI, DRF), Vue 3, React, TypeScript, Node.js, Java (Spring Boot), Docker.
     - `04 / AUTOMATIZACIÓN E IA APLICADA`: LangChain, LangGraph, Arquitectura RAG, Salidas Estructuradas (Pydantic), Bots y Backups Automatizados.
4. **Showcase de Proyectos e Ingeniería (`#proyectos`):**
   - Filtro rápido por área (`Todos`, `Full Stack & ERP`, `E-Commerce & Web`, `IA & Datos`) sin recargar la página.
   - **5 Proyectos Principales Destacados** con ficha de arquitectura, módulos implementados, stack técnico y enlace al repositorio en GitHub:
     1. **`01` · Sistema POS & Gestión "Mantecados"** (`Cafeteria` — Django, HTMX, SQLite, Impresión ESC/POS, Bot de Telegram, Instalador Offline).
     2. **`02` · E-Commerce de Celulares Reacondicionados** (`Celulares` — Django REST Framework + Vue 3 + Vite, Pasarela Wompi, Integración Logística Envía/TCC, Garantías y Sorteos).
     3. **`03` · The Brother's Gym — ERP & Control de Membresías** (`Gym` — Django 6, Tailwind CSS, ApexCharts, Reportes PDF, Auditoría de Seguridad y Build Portable).
     4. **`04` · HASHI (まもる) — Plataforma Web & Localización** (`H` — Vue 3, TypeScript, Vite, Tailwind CSS, Localizador GPS, Red de Fundaciones y Adopción).
     5. **`05` · Evaluador Inteligente de CV & Asistente Legal RAG** (`LangChain` — Python, LangChain, OpenAI Structured Outputs, Pydantic, Streamlit, PyPDF).
   - **2 Proyectos Complementarios en Tabla Técnica:**
     - `06` · Sistema de Gestión de Parqueadero (`Django 5 · SQLite · Control Operativo`).
     - `07` · GRIND — Motor de Precisión 10.00s (`JavaScript Vanilla · RequestAnimationFrame · Canvas 2D`).
5. **Experiencia Profesional (`#experiencia`):**
   - **ESE Hospital Regional de Chiquinquirá** — *Analista de Datos* (Julio 2026 – Actualidad).
   - **ORINTECH S.A.S.** — *Consultor de Soluciones TI, Datos e Infraestructura* (Marzo 2024 – Septiembre 2026 · Misión crítica asociada a IBM: Banco AV Villas, Fiscalía General de la Nación y Superintendencia de Notariado y Registro).
   - **Institución Educativa José María Silva Salazar** — *Administrador de Plataforma Web, Asesor Tecnológico y Docente de Programación* (Febrero 2024 – Mayo 2026).
   - **Desarrollador de Software Full Stack** — *Consultoría Independiente* (2025 – Actualidad).
6. **Educación, Certificaciones y Matrícula Profesional (`#credenciales`):**
   - **Ingeniero de Sistemas** — Fundación Universitaria de San Gil (UNISANGIL) · Acta de Grado No. 770 · Matrícula Profesional COPNIA `151122-0825179 STD` (con enlace directo de verificación al portal oficial de COPNIA).
   - Certificaciones verificadas: Udemy (LangChain, LangGraph y Agentes IA), MinTIC & Universidad Sergio Arboleda (Bootcamp Programación 159h), MinTIC & Universidad Distrital (Python 50h), IBM SkillsBuild (AvanzaTEC IA), UNIR & Santillana.
7. **Contacto Ejecutivo (`#contacto`):**
   - Correo directo (`rozojohan310@gmail.com`), WhatsApp/Teléfono (`+57 322 2579506`), Ubicación (`Bogotá / Boyacá, Colombia`) y enlaces a GitHub.

---

## 4. Plan de Sanitización de Repositorios para GitHub

Antes de inicializar y subir cada proyecto a GitHub:
1. **Protección de Secretos:** En `Cafeteria/config/settings.py`, leer `TELEGRAM_BOT_TOKEN` y `SECRET_KEY` desde variables de entorno (`os.environ.get`) para no exponer tokens reales en el historial de Git.
2. **Exclusión de Binarios y Datos Privados (`.gitignore`):** Excluir `venv/`, `node_modules/`, `__pycache__/`, `*.sqlite3`, `backups/`, `*.exe`, `.env`, `credentials.json` y `Gym_Portable/python/`.
3. **Documentación (`README.md`):** Dotar a cada repositorio de un `README.md` técnico con arquitectura, requisitos e instrucciones de despliegue.

