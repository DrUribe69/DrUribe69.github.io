/* ==========================================================================
   JOHAN SNAYDER ROZO PEÑA — PORTAFOLIO DE INGENIERÍA DE SISTEMAS
   Motor Interactivo Apple Pro Dark:
   Scroll Reveal, Contadores, Inspector Hero, Segmented Control, Pestañas,
   Timeline Progresivo, Spotlight (Ctrl+K), Menú Móvil y Toast de Copiado
   ========================================================================== */

const SKILL_MATRIX_ITEMS = [
  {
    code: "PY",
    name: "Python",
    hex: "#4A8FE7",
    rgb: [74, 143, 231],
    score: 96,
    weight: 15.5,
    group: "backend-data",
    detail: "Automatización, procesos ETL con Pandas, scripting corporativo y backends transaccionales.",
  },
  {
    code: "DJ",
    name: "Django & DRF",
    hex: "#52C465",
    rgb: [82, 196, 101],
    score: 94,
    weight: 12.5,
    group: "backend-data",
    detail: "4 sistemas completos (POS Mantecados, E-Commerce API, The Brother's Gym ERP y Parqueadero).",
  },
  {
    code: "SQL",
    name: "SQL & PostgreSQL",
    hex: "#D9579F",
    rgb: [217, 87, 159],
    score: 95,
    weight: 12,
    group: "backend-data",
    detail: "Consultas complejas, optimización relacional en PostgreSQL, SQL Server, MySQL y SQLite.",
  },
  {
    code: "JS",
    name: "JavaScript & TS",
    hex: "#8B5CF6",
    rgb: [139, 92, 246],
    score: 90,
    weight: 10,
    group: "frontend-ai",
    detail: "Desarrollo moderno ES6+, tipado estricto con TypeScript, manipulación DOM y clientes SPA.",
  },
  {
    code: "VUE",
    name: "Vue 3 & React",
    hex: "#4BC0D9",
    rgb: [75, 192, 217],
    score: 89,
    weight: 10,
    group: "frontend-ai",
    detail: "SPAs reactivas con Composition API, Vite, estado en Pinia, componentes modulares y Tailwind CSS.",
  },
  {
    code: "API",
    name: "FastAPI & REST",
    hex: "#E5B842",
    rgb: [229, 184, 66],
    score: 87,
    weight: 7,
    group: "backend-data",
    detail: "Microservicios asíncronos, webhooks de pasarelas de pago (Wompi), logística y bots en Telegram.",
  },
  {
    code: "BI",
    name: "Power BI & ETL",
    hex: "#A1A1AA",
    rgb: [161, 161, 170],
    score: 91,
    weight: 7,
    group: "backend-data",
    detail: "Tableros gerenciales interactivos, modelado de indicadores, depuración masiva y KPIs.",
  },
  {
    code: "IA",
    name: "LangChain & RAG",
    hex: "#E68A3E",
    rgb: [230, 138, 62],
    score: 86,
    weight: 6,
    group: "frontend-ai",
    detail: "Cadenas LCEL, LangGraph, salidas estructuradas con Pydantic, Streamlit y recuperación documental.",
  },
  {
    code: "OPS",
    name: "Docker & Git",
    hex: "#E05252",
    rgb: [224, 82, 82],
    score: 85,
    weight: 5,
    group: "frontend-ai",
    detail: "Control de versiones en GitHub, contenedores, empaquetados portables offline y respaldos automáticos.",
  },
  {
    code: "XLS",
    name: "Excel & Tableau",
    hex: "#2DD4BF",
    rgb: [45, 212, 191],
    score: 88,
    weight: 6,
    group: "backend-data",
    detail: "Tablas dinámicas avanzadas, cruces financieros, pipelines OpenPyXL y visualización ejecutiva en Tableau.",
  },
  {
    code: "NJS",
    name: "Node.js & Express",
    hex: "#84CC16",
    rgb: [132, 204, 22],
    score: 60,
    weight: 4.5,
    group: "frontend-ai",
    isBasic: true,
    detail: "Conocimientos básicos Junior: APIs REST con Express, asincronía, middlewares y ecosistema npm.",
  },
  {
    code: "SPR",
    name: "Spring, .NET & Angular",
    hex: "#6366F1",
    rgb: [99, 102, 241],
    score: 55,
    weight: 4.5,
    group: "backend-data",
    isBasic: true,
    detail: "Conocimientos básicos Junior: fundamentos MVC orientados a objetos (Java / C#), controladores REST y SPAs.",
  },
];

/* Pigmentos profundos de alto contraste para Modo Claro (Apple Light) */
const LIGHT_MODE_PIGMENTS = {
  "74,143,231": [0, 86, 206],     // Azul Cobalto intenso (#0056CE)
  "82,196,101": [10, 136, 46],    // Verde Esmeralda profundo (#0A882E)
  "217,87,159": [182, 18, 108],   // Magenta intenso (#B6126C)
  "139,92,246": [96, 32, 216],    // Violeta profundo (#6020D8)
  "75,192,217": [0, 118, 162],    // Cian Océano profundo (#0076A2)
  "229,184,66": [180, 98, 0],     // Ámbar oscuro legible (#B46200)
  "161,161,170": [58, 64, 82],    // Pizarra nítido para BI (#3A4052)
  "230,138,62": [198, 70, 4],     // Naranja quemado vivo (#C64604)
  "224,82,82": [194, 26, 34],     // Rojo Carmesí profundo (#C21A22)
  "45,212,191": [0, 132, 114],    // Jade / Verde Azulado para Excel & Tableau (#008472)
  "132,204,22": [74, 128, 0],     // Verde Oliva / Lima Node.js (#4A8000)
  "99,102,241": [58, 54, 196],    // Índigo profundo para Spring / .NET (#3A36C4)
};

function getThemeRgb(rgb, isLight) {
  if (!isLight) return rgb;
  const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
  if (LIGHT_MODE_PIGMENTS[key]) return LIGHT_MODE_PIGMENTS[key];
  return [
    Math.round(rgb[0] * 0.66),
    Math.round(rgb[1] * 0.66),
    Math.round(rgb[2] * 0.66),
  ];
}

function rgbToCssHex(rgb) {
  return (
    "#" +
    rgb
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function mixHighlightRgb(rgb, highlightMix, isLight) {
  if (highlightMix <= 0) return rgb;
  if (!isLight) {
    return [
      Math.round(rgb[0] + (255 - rgb[0]) * highlightMix),
      Math.round(rgb[1] + (255 - rgb[1]) * highlightMix),
      Math.round(rgb[2] + (255 - rgb[2]) * highlightMix),
    ];
  }
  const darkFactor = 1 - highlightMix * 0.44;
  return [
    Math.round(rgb[0] * darkFactor),
    Math.round(rgb[1] * darkFactor),
    Math.round(rgb[2] * darkFactor),
  ];
}

const MATRIX_SCAN_PATHS = [
  "~/Cafeteria/ventas/views.py",
  "~/Cafeteria/impresion.py",
  "~/Celulares/backend/products/serializers.py",
  "~/Celulares/frontend/src/App.vue",
  "~/Gym/gym/models.py",
  "~/Gym/gym/management/commands/importar_excel.py",
  "~/Hashi/src/components/SeccionLocalizadorGPS.vue",
  "~/LangChain/ProyectoHV/cv_evaluator.py",
  "~/Parqueadero/Aplicaciones/GestionParqueadero/models.py",
];

const INSPECTOR_STACK = {
  backend: {
    tags: ["Python", "Django 5/6", "Django REST Framework", "FastAPI", "Node.js", "Spring Boot", "APIs REST / SOAP"],
    note: "Arquitecturas transaccionales offline/online, middlewares de seguridad, webhooks de pago y servicios RESTful desacoplados.",
  },
  frontend: {
    tags: ["Vue 3 (Composition API)", "TypeScript", "React", "Vite", "HTMX", "Tailwind CSS", "HTML5 / CSS3"],
    note: "Interfaces de precisión con tipado estricto, estado reactivo en Pinia, micro-interacciones y rendimiento optimizado.",
  },
  datos: {
    tags: ["SQL Avanzado", "PostgreSQL", "SQL Server", "MySQL", "Python (Pandas / ETL)", "Power BI", "Tableau", "XML UBL 2.1", "JSON RIPS"],
    note: "Ingeniería de datos, extracción y cruce masivo en SQL/Python, validación estructural XML/JSON y tableros gerenciales de auditoría (proyectos IBM y HRC).",
  },
  ia: {
    tags: ["LangChain (LCEL)", "LangGraph", "Pydantic", "Arquitectura RAG", "Docker", "Git / GitHub", "Telegram Bot API"],
    note: "Pipelines documentales con salidas estructuradas deterministas, automatización de respaldos corporativos y bots operativos.",
  },
};

const PROJECT_SPECS = {
  "proj-cafeteria": {
    kicker: "PROYECTO 01 · ARQUITECTURA TRANSACCIONAL POS",
    title: 'Sistema POS & Gestión "Mantecados"',
    description:
      "Sistema de Punto de Venta (POS) diseñado para operación continua sin dependencia de internet en entornos comerciales Windows. Integra control de turnos de caja, pedidos personalizados de pastelería, fidelización y alertas operativas vía Telegram.",
    tree: `Cafeteria/
├── bot/                 # Integración Telegram Bot API (handlers.py, notify.py)
├── caja/                # Apertura, arqueo y cierre de turnos de caja
├── config/              # Configuración central Django (es-co, America/Bogota)
├── fidelidad/           # Acumulación de puntos y redención por cliente
├── inventario/          # Control de insumos y alertas de stock mínimo
├── productos/           # Catálogo y categorías de cafetería
├── tortas/              # Gestión de encargos, abonos y entregas programadas
├── usuarios/            # Autenticación por roles y acceso rápido por PIN
├── ventas/              # Motor POS con django_htmx y notificaciones
├── impresion.py         # Driver ESC/POS directo para impresora XPrinter XP80
└── 1_INSTALAR_EN_ESTE_EQUIPO.bat  # Despliegue offline desde carpeta wheels/`,
    highlights: [
      "Autenticación dual: <code>ModelBackend</code> estándar para administración y <code>ventas.auth.NoPasswordBackend</code> para operación ágil de cajeros en mostrador.",
      "Respaldo automático: Cada arranque de <code>iniciar_sistema.bat</code> genera copia fechada de <code>db.sqlite3</code> en <code>backups/</code> garantizando cero pérdida transaccional.",
      "Sanitización GitHub: Token de Telegram externalizado a variable de entorno (<code>TELEGRAM_BOT_TOKEN</code>) y exclusión de bases SQLite de clientes.",
    ],
  },
  "proj-celulares": {
    kicker: "PROYECTO 02 · ARQUITECTURA DESACOPLADA DRF + VUE 3",
    title: "E-Commerce de Celulares Reacondicionados",
    description:
      "Plataforma completa de comercio electrónico adaptada al mercado colombiano (COP), estructurada en dos capas independientes: API RESTful en Django y Single Page Application (SPA) en Vue 3 + Vite.",
    tree: `Celulares/
├── backend/
│   ├── config/          # Configuración ASGI/WSGI y rutas de la API
│   ├── inventory/       # Control de existencias y asignación de SKUs de 5 dígitos
│   ├── products/        # Modelos, filtros avanzados y gamas (Premium, Óptimo, Esencial)
│   ├── raffles/         # Módulo de sorteos promocionales vinculados a lotería
│   ├── sales/           # Órdenes, facturación secuencial y estados de pedido
│   ├── shipping/        # Servicios de cotización y guías con Envía y TCC
│   ├── store_config/    # Configuración dinámica de tienda y plantillas WhatsApp
│   └── warranties/      # Gestión de garantías de 30 días por IMEI/SKU
└── frontend/
    └── src/             # Vue 3 + Vite + Pinia stores + Vue Router + integración Wompi`,
    highlights: [
      "Motor de precios transparente: Cálculo dinámico de descuento porcentual y clasificación estandarizada de estado de batería (&gt;90%, &gt;80%, &gt;70%).",
      "Integración logística y pagos: Scripts y servicios de validación de webhooks para Wompi y cotizadores de transportadoras nacionales.",
      "Sanitización GitHub: Exclusión de <code>.env</code>, caché local <code>django_cache/</code> y <code>node_modules/</code>.",
    ],
  },
  "proj-gym": {
    kicker: "PROYECTO 03 · ERP DEPORTIVO & BUILD PORTABLE",
    title: "The Brother's Gym — ERP & Control de Membresías",
    description:
      "Sistema administrativo en Django 6 diseñado para reemplazar hojas de cálculo mediante una base de datos relacional auditada, control de caja diario multimétodo y distribución portable sin instalador.",
    tree: `Gym/
├── gym/
│   ├── management/commands/importar_excel.py  # Pipeline ETL desde Excel histórico
│   ├── middleware.py    # EstadisticasSessionMiddleware & LicenciaMiddleware
│   ├── models.py        # UsuarioGym, Membresia (Calendario/Valera), Renovacion
│   ├── views.py         # Dashboard, Caja del día, Alertas, Estadísticas y Tarifas
│   └── utils.py         # Cálculo de estados (ACTIVO, POR_VENCER, VENCIDO, VALERA)
├── static/              # Tailwind CSS local, ApexCharts, Flatpickr, jsPDF
├── templates/gym/       # Vistas modulares de caja, usuarios, alertas y reportes
└── crear_portable.ps1   # Empaquetador automático con runtime Python 3.11 embebido`,
    highlights: [
      "Lógica híbrida de membresías: Soporte simultáneo para planes por vigencia de calendario (Mensualidad, Quincena, Estudiante) y planes por descuento de tiquetera (<code>VALERA_15</code>).",
      "Seguridad de indicadores: Protección por sesión mediante middleware dedicado para el módulo financiero de estadísticas y reportes de rango.",
      "Sanitización GitHub: Exclusión del binario embebido <code>Gym_Portable/python/</code>, archivos <code>.xlsx</code> de clientes y <code>db.sqlite3</code>.",
    ],
  },
  "proj-hashi": {
    kicker: "PROYECTO 04 · FRONTEND TIPADO VUE 3 + TYPESCRIPT",
    title: "HASHI (まもる) — Plataforma Web & Localizador GPS",
    description:
      "Aplicación web moderna enfocada en el bienestar animal, trazabilidad por GPS e integración de fundaciones y comercios aliados, lista para despliegue continuo en Vercel.",
    tree: `H/
├── src/
│   ├── components/
│   │   ├── SeccionPrincipal.vue
│   │   ├── SeccionLocalizadorGPS.vue
│   │   ├── SeccionFundaciones.vue
│   │   ├── SeccionEstadisticasFundaciones.vue
│   │   ├── SeccionTiendasAliadas.vue
│   │   ├── SeccionBeneficios.vue
│   │   ├── SeccionEcosistema.vue
│   │   ├── ModalFormularioAdopcion.vue
│   │   ├── ModalListaDeEspera.vue
│   │   └── WidgetWhatsApp.vue
│   ├── App.vue
│   └── main.ts
├── tsconfig.json
└── vite.config.ts`,
    highlights: [
      "Arquitectura basada en componentes desacoplados con Vue 3 Composition API (<code>&lt;script setup lang=\"ts\"&gt;</code>).",
      "Flujos modales sin pérdida de contexto para postulación de adopción y registro en lista de espera.",
      "Sanitización GitHub: Exclusión de artefactos temporales (<code>temp_docx.zip</code>, <code>dist/</code> y <code>.vercel/</code>).",
    ],
  },
  "proj-langchain": {
    kicker: "PROYECTO 05 · PROCESAMIENTO DOCUMENTAL & RAG",
    title: "Evaluador Estructurado de CV & Asistente Legal RAG",
    description:
      "Aplicación de ingeniería sobre Modelos de Lenguaje utilizando LangChain Expression Language (LCEL) y validación estricta de datos con Pydantic para reclutamiento técnico y consulta jurídica.",
    tree: `LangChain/
├── ProyectoHV/
│   ├── cv_model.py       # Esquema Pydantic (AnalisisCV: ajuste, fortalezas, brechas)
│   ├── cv_prompts.py     # Sistema de prompts estructurados de evaluación
│   ├── cv_evaluator.py   # Cadena LCEL: chat_prompt | modelo.with_structured_output()
│   ├── pdf_processor.py  # Extracción y normalización de texto desde PDF
│   └── streamlit_ui.py   # Interfaz interactiva para análisis de candidatos
└── asistente_legal_RAG/  # Flujo de Recuperación Aumentada (RAG) sobre corpus legal`,
    highlights: [
      "Determinismo estructural: Uso de <code>.with_structured_output(AnalisisCV)</code> con temperatura controlada (<code>0.2</code>) y bloque de contingencia ante PDFs corruptos.",
      "Separación limpia de responsabilidades entre extracción PDF, definición de modelos de dominio, ingeniería de prompts e interfaz de usuario.",
      "Sanitización GitHub: Exclusión estricta de <code>credentials.json</code> y entornos virtuales <code>venv/</code>.",
    ],
  },
  "proj-autoservicio": {
    kicker: "PROYECTO 05 · POS OFFLINE-FIRST & INVENTARIO FEFO",
    title: "AutoServicio — POS, Inventario FEFO y Bot de Telegram",
    description:
      "Sistema local offline-first para supermercados pequeños y tiendas de barrio en Windows. Combina 10 apps modulares en Django 5.2 + DRF (SQLite WAL + Waitress) con un frontend reactivo en Vue 3.5 + TypeScript + Pinia + Tailwind CSS v4, lectura USB HID/báscula, impresión ESC/POS (58/80mm), arqueo ciego, fiados y worker de alertas en Telegram.",
    repo: "autoservicio-pos-erp",
    tree: `AutoServicio/
├── backend/
│   ├── apps/
│   │   ├── pos/            # Ventas, tickets en espera y pagos mixtos
│   │   ├── inventory/      # Control FEFO por lotes, vencimientos y Kardex
│   │   ├── purchases/      # Compras por pacas/cajas y actualización de costos
│   │   ├── suppliers/      # Catálogo de proveedores e historial de precios
│   │   ├── cash_register/  # Turnos de caja, egresos y arqueo ciego
│   │   ├── credits/        # Gestión de clientes fiados y abonos
│   │   ├── hardware/       # Impresión térmica ESC/POS (58/80mm)
│   │   └── telegram_bot/   # Consultas remotas y outbox de alertas
│   └── config/             # Settings modular (base/local/test) + Pytest
├── frontend/src/           # Vue 3.5 + TypeScript 6 + Pinia + Tailwind v4 + Vitest
└── launcher/               # Iniciar_AutoServicio.bat + respaldos SQLite WAL`,
    highlights: [
      "Integridad financiera y moneda entera: Cálculos exactos sin errores de punto flotante (<code>BigInt</code> en compras y moneda entera COP en backend), arqueo ciego de caja y trazabilidad completa de fiados.",
      "Operación offline-first resiliente: Arranque 1-clic con Waitress + WhiteNoise, <code>PRAGMA wal_checkpoint(TRUNCATE)</code> y respaldo atómico en caliente conservando las últimas 30 copias.",
      "Calidad verificada: Suite automatizada en <code>Pytest</code> (backend) y <code>Vitest</code> + <code>vue-tsc</code> (frontend).",
    ],
  },
  "github-guide": {
    kicker: "ESTÁNDAR DE PUBLICACIÓN Y SEGURIDAD DE CÓDIGO",
    title: "Protocolo de Sanitización e Índice de Repositorios",
    description:
      "Todos los repositorios publicados aplican reglas estrictas de seguridad e higiene de código para proteger secretos de infraestructura, tokens de integración y datos sensibles de clientes reales.",
    hasGitHubEditor: false,
    tree: `# Índice de repositorios públicos documentados:
1. DrUribe69.github.io                      # Portafolio interactivo de Ingeniería de Sistemas
2. cafeteria-pos-mantecados                 # Sistema POS Django 6 + HTMX + Impresión ESC/POS
3. celulares-reacondicionados-ecommerce     # API DRF + SimpleJWT + Vue 3 Pinia + Wompi & Envia.com
4. the-brothers-gym-erp                     # ERP Django + Tailwind + ApexCharts + ETL Excel
5. hashi-ecosystem-web                      # SPA Vue 3.5 + TypeScript 6 + Leaflet Maps
6. autoservicio-pos-erp                     # POS Offline-First Django 5.2 + Vue 3 TS + FEFO + WAL
7. langchain-cv-evaluator-rag               # Evaluador Pydantic + Asistente Legal RAG
8. sistema-gestion-parqueadero              # Control vehicular y liquidación en Django 5`,
    highlights: [
      "Protección de datos y secretos: Exclusión garantizada de bases de datos operativas (<code>*.sqlite3</code>), variables de entorno (<code>.env</code>), llaves privadas (<code>credentials.json</code>) y artefactos compilados.",
      "Documentación reproducible: Cada repositorio incluye especificación de arquitectura, dependencias exactas y guía limpia de despliegue.",
    ],
  },
};

const SPOTLIGHT_ACTIONS = [
  { group: "Navegación", title: "Ir a Capacidades Técnicas", sub: "01 · Matriz de 12 tecnologías y Bento Grid", keywords: "capacidades stack sql python excel tableau node spring", run: () => jumpToSection("capacidades") },
  { group: "Navegación", title: "Ir a Radiografía de Sistemas y Datos", sub: "02 · Arquitectura Full Stack y Analítica de Datos", keywords: "telemetria kpis dashboard metricas etl", run: () => jumpToSection("telemetria") },
  { group: "Navegación", title: "Ir a Proyectos y Repositorios", sub: "03 · 08 sistemas documentados", keywords: "proyectos github repositorios codigo", run: () => jumpToSection("proyectos") },
  { group: "Navegación", title: "Ir a Experiencia Profesional", sub: "04 · HRC, ORINTECH IBM, Docencia", keywords: "experiencia trabajo hospital hrc ibm orintech av villas", run: () => jumpToSection("experiencia") },
  { group: "Navegación", title: "Ir a Credenciales y COPNIA", sub: "05 · Título UNISANGIL & Certificaciones", keywords: "credenciales copnia titulo certificaciones udemy mintic", run: () => jumpToSection("credenciales") },
  { group: "Navegación", title: "Ir a Contacto Directo", sub: "06 · Correo, WhatsApp y Ubicación", keywords: "contacto correo telefono whatsapp", run: () => jumpToSection("contacto") },
  { group: "Proyectos", title: 'Arquitectura: Sistema POS "Mantecados"', sub: "Django 6 · HTMX · ESC/POS · Telegram Bot", keywords: "cafeteria pos mantecados django htmx telegram", run: () => openModal("proj-cafeteria") },
  { group: "Proyectos", title: "Arquitectura: E-Commerce Celulares Reacondicionados", sub: "Django REST Framework · Vue 3 · Wompi · Envia.com", keywords: "celulares ecommerce vue drf wompi envia tcc", run: () => openModal("proj-celulares") },
  { group: "Proyectos", title: "Arquitectura: The Brother's Gym ERP", sub: "Django · ApexCharts · ETL Excel · Build Portable", keywords: "gym erp membresias django apexcharts excel", run: () => openModal("proj-gym") },
  { group: "Proyectos", title: "Arquitectura: HASHI (まもる) Web Platform", sub: "Vue 3 · TypeScript · Mapas Leaflet", keywords: "hashi vue typescript gps leaflet adopcion", run: () => openModal("proj-hashi") },
  { group: "Proyectos", title: "Arquitectura: AutoServicio POS & Inventario FEFO", sub: "Django 5.2 DRF · Vue 3 TS · SQLite WAL · ESC/POS", keywords: "autoservicio supermercado pos fefo kardex django vue typescript telegram", run: () => openModal("proj-autoservicio") },
  { group: "Proyectos", title: "Arquitectura: Evaluador CV & Asistente Legal RAG", sub: "Python · LangChain · Pydantic · Streamlit", keywords: "langchain rag ia cv evaluador pydantic streamlit", run: () => openModal("proj-langchain") },
  { group: "Acciones Rápidas", title: "Alternar Modo Oscuro / Modo Claro", sub: "Cambiar apariencia visual de la página", keywords: "tema claro oscuro light dark sol luna modo", run: () => togglePortfolioTheme() },
  { group: "Acciones Rápidas", title: "Copiar Correo Electrónico", sub: "rozojohan310@gmail.com", keywords: "copiar email correo", run: () => copyText("rozojohan310@gmail.com", "Correo electrónico") },
  { group: "Acciones Rápidas", title: "Copiar Teléfono / WhatsApp", sub: "+57 322 257 9506", keywords: "copiar telefono celular whatsapp", run: () => copyText("+57 322 257 9506", "Número de contacto") },
  { group: "Acciones Rápidas", title: "Copiar Matrícula Profesional COPNIA", sub: "151122-0825179 STD", keywords: "copiar matricula tarjeta copnia", run: () => copyText("151122-0825179 STD", "Matrícula COPNIA") },
  { group: "Acciones Rápidas", title: "Ver Protocolo de Seguridad e Índice GitHub", sub: "Estándar de sanitización de repositorios", keywords: "github protocolo seguridad repositorios", run: () => openModal("github-guide") },
];

let currentGitHubUser = "DrUribe69";
let toastTimer = null;
let spotlightFiltered = [];
let spotlightSelectedIndex = 0;

/* ==========================================================================
   TOAST Y COPIADO EN 1 CLIC
   ========================================================================== */

function showToast(message) {
  const toast = document.getElementById("toast-notification");
  const msgEl = document.getElementById("toast-message");
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function copyText(text, label) {
  const doneMessage = label ? `${label} copiado al portapapeles` : "Copiado al portapapeles";

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(doneMessage),
      () => fallbackCopy(text, doneMessage)
    );
  } else {
    fallbackCopy(text, doneMessage);
  }
}

function fallbackCopy(text, message) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
    showToast(message);
  } catch (_) {
    showToast("No se pudo copiar automáticamente");
  }
  document.body.removeChild(area);
}

function setupCopyButtons() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-copy]");
    if (!trigger) return;
    const text = trigger.getAttribute("data-copy");
    const label = trigger.getAttribute("data-copy-label");
    if (text) copyText(text, label);
  });
}

/* ==========================================================================
   SINCRONIZACIÓN DE USUARIO GITHUB
   ========================================================================== */

function updateGitHubUsername(rawUsername) {
  const username = (rawUsername || "DrUribe69").trim().replace(/^@/, "") || "DrUribe69";
  currentGitHubUser = username;

  const headerLink = document.getElementById("header-github-link");
  if (headerLink) {
    headerLink.href = `https://github.com/${username}`;
  }

  document.querySelectorAll(".repo-link").forEach((anchor) => {
    const repo = anchor.getAttribute("data-repo");
    if (repo) {
      anchor.href = `https://github.com/${username}/${repo}`;
    }
  });

  document.querySelectorAll(".project-repo-path").forEach((span) => {
    const slug = span.getAttribute("data-repo-slug");
    if (slug) {
      span.textContent = `github.com/${username}/${slug}`;
    }
  });

  document.querySelectorAll(".repo-copy-chip").forEach((chip) => {
    const slug = chip.getAttribute("data-repo-slug");
    if (slug) {
      chip.setAttribute("data-copy", `https://github.com/${username}/${slug}`);
    }
  });

  try {
    localStorage.setItem("portfolio_github_user", username);
  } catch (_) {}
}

/* ==========================================================================
   SCROLL REVEAL Y CONTADORES NUMÉRICOS
   ========================================================================== */

function setupScrollReveal() {
  document.documentElement.classList.add("js-motion-ready");
  const elements = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute("data-count-target") || "0");
  const decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
  const pad = parseInt(el.getAttribute("data-count-pad") || "0", 10);
  const suffix = el.getAttribute("data-count-suffix") || "";
  const duration = 900;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    let formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
    if (pad > 0) formatted = formatted.padStart(pad, "0");
    el.textContent = `${formatted}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

function setupMetricCounters() {
  const counters = document.querySelectorAll("[data-count-target]");
  if (!counters.length) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   PROGRESO DE LECTURA, SCROLL SPY Y TIMELINE DE EXPERIENCIA
   ========================================================================== */

function setupScrollTelemetry() {
  const progressBar = document.getElementById("reading-progress");
  const navLinks = document.querySelectorAll(".nav-link[data-section], .mobile-nav-link[data-section]");
  const sections = ["capacidades", "telemetria", "proyectos", "experiencia", "credenciales", "contacto"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const timeline = document.getElementById("experience-timeline");
  const timelineProgress = document.getElementById("timeline-progress");
  const expCards = document.querySelectorAll(".experience-card");

  let ticking = false;

  function update() {
    ticking = false;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    // Scroll Spy
    const offset = window.scrollY + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === activeId);
    });

    // Progreso de Timeline de Experiencia
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.62;
      const filled = Math.min(Math.max((triggerY - rect.top) / rect.height, 0), 1);
      timelineProgress.style.transform = `scaleY(${filled})`;

      expCards.forEach((card, idx) => {
        const cardRect = card.getBoundingClientRect();
        const isPassed = cardRect.top <= triggerY || idx === 0;
        card.classList.toggle("is-active-node", isPassed);
      });
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ==========================================================================
   INSPECTOR INTERACTIVO DEL HERO
   ========================================================================== */

function setupHeroInspector() {
  const tabs = document.querySelectorAll(".inspector-tab");
  const panels = document.querySelectorAll(".inspector-panel");
  const indicator = document.getElementById("inspector-tab-indicator");

  function positionIndicator(activeTab) {
    if (!indicator || !activeTab) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft - 8}px)`;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-inspector-tab");
      tabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });
      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.getAttribute("data-inspector-panel") === target);
      });
      positionIndicator(tab);
    });
  });

  const initialTab = document.querySelector(".inspector-tab.active");
  positionIndicator(initialTab);
  window.addEventListener("resize", () => {
    positionIndicator(document.querySelector(".inspector-tab.active"));
  });

  // Pipeline interactivo en Tab Datos
  const pipelineNodes = document.querySelectorAll(".pipeline-node");
  const detailBox = document.getElementById("pipeline-detail-box");
  pipelineNodes.forEach((node) => {
    node.addEventListener("click", () => {
      pipelineNodes.forEach((n) => n.classList.remove("active"));
      node.classList.add("active");
      if (detailBox) {
        detailBox.textContent = node.getAttribute("data-pipeline-detail") || "";
      }
    });
  });

  // Capas interactivas en Tab Stack
  const stackBtns = document.querySelectorAll(".stack-layer-btn");
  const stackTagsEl = document.getElementById("inspector-stack-tags");
  const stackNoteEl = document.getElementById("inspector-stack-note");

  function renderStackLayer(layerKey) {
    const data = INSPECTOR_STACK[layerKey];
    if (!data || !stackTagsEl || !stackNoteEl) return;
    stackTagsEl.innerHTML = data.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("");
    stackNoteEl.textContent = data.note;
  }

  stackBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-stack-layer");
      stackBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderStackLayer(key);
    });
  });
  renderStackLayer("backend");
}

/* ==========================================================================
   SEGMENTED CONTROL DESLIZANTE Y PESTAÑAS INTERNAS DE PROYECTOS
   ========================================================================== */

let activateProjectFilter = () => {};

function setupSegmentedFilters() {
  const control = document.getElementById("project-filter-control");
  const slider = document.getElementById("filter-slider");
  if (!control) return;
  const buttons = control.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll(".project-card");
  const tableRows = document.querySelectorAll(".tech-table tbody tr");
  const secondaryBlock = document.getElementById("secondary-projects-block");
  const countBadge = document.getElementById("projects-visible-count");

  function moveSlider(btn) {
    if (!slider || !btn || !control) return;
    slider.style.width = `${btn.offsetWidth}px`;
    slider.style.height = `${btn.offsetHeight}px`;
    slider.style.transform = `translate(${btn.offsetLeft - 4}px, ${btn.offsetTop - 4}px)`;
  }

  function applyFilter(filter) {
    let activeButton = null;
    buttons.forEach((b) => {
      const match = b.getAttribute("data-filter") === filter;
      b.classList.toggle("active", match);
      b.setAttribute("aria-selected", String(match));
      if (match) activeButton = b;
    });
    if (activeButton) moveSlider(activeButton);

    let visibleCount = 0;

    cards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const show = filter === "all" || category === filter;
      card.style.display = show ? "block" : "none";
      if (show) {
        visibleCount++;
        card.classList.remove("filter-enter");
        void card.offsetWidth;
        card.classList.add("filter-enter");
      }
    });

    let visibleRows = 0;
    tableRows.forEach((row) => {
      const category = row.getAttribute("data-category");
      const show = filter === "all" || category === filter;
      row.style.display = show ? "table-row" : "none";
      if (show) {
        visibleRows++;
        visibleCount++;
      }
    });

    if (secondaryBlock) {
      secondaryBlock.style.display = visibleRows > 0 ? "block" : "none";
    }

    if (countBadge) {
      const formatted = String(visibleCount).padStart(2, "0");
      countBadge.textContent = `MOSTRANDO ${formatted} DE 07`;
    }
  }

  activateProjectFilter = applyFilter;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  const initialActive = control.querySelector(".filter-btn.active");
  moveSlider(initialActive);
  requestAnimationFrame(() => moveSlider(control.querySelector(".filter-btn.active")));
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      moveSlider(control.querySelector(".filter-btn.active"));
    });
    ro.observe(control);
  } else {
    window.addEventListener("resize", () => {
      moveSlider(control.querySelector(".filter-btn.active"));
    });
  }
}

function setupProjectCardTabs() {
  document.querySelectorAll(".project-card").forEach((card) => {
    const tabBtns = card.querySelectorAll(".project-tab-btn");
    const panels = card.querySelectorAll(".project-tab-panel");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-card-tab");
        tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((panel) => {
          panel.classList.toggle("active", panel.getAttribute("data-card-panel") === target);
        });
      });
    });
  });
}

function jumpToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function jumpToFilter(filterKey) {
  activateProjectFilter(filterKey);
  jumpToSection("proyectos");
}

/* ==========================================================================
   MODAL DE ESPECIFICACIÓN TÉCNICA Y CONFIGURACIÓN GITHUB
   ========================================================================== */

function openModal(specKey) {
  const spec = PROJECT_SPECS[specKey];
  const modal = document.getElementById("tech-modal");
  const kickerEl = document.getElementById("modal-kicker");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");

  if (!spec || !modal || !kickerEl || !titleEl || !bodyEl) return;

  closeSpotlight();
  kickerEl.textContent = spec.kicker;
  titleEl.textContent = spec.title;

  const highlightsHtml = spec.highlights.map((item) => `<li>${item}</li>`).join("");

  const githubEditorHtml = spec.hasGitHubEditor
    ? `
      <div class="github-modal-config">
        <label for="github-modal-input" class="section-kicker" style="margin: 0;">USUARIO GITHUB:</label>
        <input
          id="github-modal-input"
          type="text"
          class="github-modal-input"
          value="${currentGitHubUser}"
          placeholder="tu-usuario-github"
        />
        <button type="button" class="btn btn-primary btn-sm" id="github-save-btn">Aplicar</button>
      </div>
    `
    : "";

  bodyEl.innerHTML = `
    <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.62; margin-bottom: 18px;">
      ${spec.description}
    </p>
    ${githubEditorHtml}
    <div class="section-kicker" style="margin-bottom: 6px;">ESTRUCTURA DEL REPOSITORIO</div>
    <div class="code-block">${spec.tree}</div>
    <div class="section-kicker" style="margin-bottom: 10px;">DECISIONES DE INGENIERÍA Y SEGURIDAD</div>
    <ul class="exp-bullets">${highlightsHtml}</ul>
  `;

  if (spec.hasGitHubEditor) {
    const input = document.getElementById("github-modal-input");
    const saveBtn = document.getElementById("github-save-btn");
    const applyUser = () => {
      if (!input) return;
      updateGitHubUsername(input.value);
      showToast(`Enlaces actualizados para github.com/${currentGitHubUser}`);
    };
    if (saveBtn) saveBtn.addEventListener("click", applyUser);
    if (input) {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") applyUser();
      });
    }
  }

  modal.classList.add("open");
  document.body.classList.add("modal-open");
}

function closeModal() {
  const modal = document.getElementById("tech-modal");
  if (modal) {
    modal.classList.remove("open");
  }
  const spotlight = document.getElementById("spotlight-modal");
  if (!spotlight || !spotlight.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

/* ==========================================================================
   PALETA DE COMANDOS SPOTLIGHT (CTRL+K / CMD+K)
   ========================================================================== */

function renderSpotlightResults(query) {
  const container = document.getElementById("spotlight-results");
  if (!container) return;

  const q = (query || "").trim().toLowerCase();
  spotlightFiltered = SPOTLIGHT_ACTIONS.filter((action) => {
    if (!q) return true;
    return `${action.title} ${action.sub} ${action.group} ${action.keywords}`.toLowerCase().includes(q);
  });

  if (!spotlightFiltered.length) {
    container.innerHTML = `<div class="spotlight-empty">Sin resultados para "${query}".</div>`;
    return;
  }

  if (spotlightSelectedIndex >= spotlightFiltered.length) {
    spotlightSelectedIndex = 0;
  }

  const grouped = {};
  spotlightFiltered.forEach((item, index) => {
    if (!grouped[item.group]) grouped[item.group] = [];
    grouped[item.group].push({ ...item, index });
  });

  let html = "";
  Object.entries(grouped).forEach(([groupName, items]) => {
    html += `<div class="spotlight-group-label">${groupName}</div>`;
    items.forEach((item) => {
      const selectedClass = item.index === spotlightSelectedIndex ? " selected" : "";
      html += `
        <button type="button" class="spotlight-item${selectedClass}" role="option" data-spotlight-idx="${item.index}">
          <span class="spotlight-item-title">${item.title}</span>
          <span class="spotlight-item-sub">${item.sub}</span>
        </button>
      `;
    });
  });

  container.innerHTML = html;

  container.querySelectorAll(".spotlight-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-spotlight-idx") || "0", 10);
      executeSpotlightItem(idx);
    });
  });
}

function executeSpotlightItem(index) {
  const item = spotlightFiltered[index];
  if (!item) return;
  closeSpotlight();
  item.run();
}

function openSpotlight() {
  const modal = document.getElementById("spotlight-modal");
  const input = document.getElementById("spotlight-input");
  if (!modal) return;

  closeModal();
  closeMobileMenu();
  spotlightSelectedIndex = 0;
  if (input) input.value = "";
  renderSpotlightResults("");

  modal.classList.add("open");
  document.body.classList.add("modal-open");

  if (input) {
    setTimeout(() => input.focus(), 40);
  }
}

function closeSpotlight() {
  const modal = document.getElementById("spotlight-modal");
  if (modal) {
    modal.classList.remove("open");
  }
  const techModal = document.getElementById("tech-modal");
  if (!techModal || !techModal.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

function setupSpotlight() {
  const modal = document.getElementById("spotlight-modal");
  const input = document.getElementById("spotlight-input");
  const hint = document.getElementById("cmd-shortcut-hint");

  if (hint && /Mac|iPhone|iPad/i.test(navigator.platform || "")) {
    hint.textContent = "⌘K";
  }

  if (input) {
    input.addEventListener("input", (e) => {
      spotlightSelectedIndex = 0;
      renderSpotlightResults(e.target.value);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!spotlightFiltered.length) return;
        spotlightSelectedIndex = (spotlightSelectedIndex + 1) % spotlightFiltered.length;
        renderSpotlightResults(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!spotlightFiltered.length) return;
        spotlightSelectedIndex = (spotlightSelectedIndex - 1 + spotlightFiltered.length) % spotlightFiltered.length;
        renderSpotlightResults(input.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeSpotlightItem(spotlightSelectedIndex);
      }
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSpotlight();
    });
  }
}

/* ==========================================================================
   MENÚ MÓVIL ACCESIBLE
   ========================================================================== */

function closeMobileMenu() {
  const drawer = document.getElementById("mobile-nav-drawer");
  const toggle = document.getElementById("mobile-menu-toggle");
  if (drawer) drawer.classList.remove("open");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}

function setupMobileMenu() {
  const drawer = document.getElementById("mobile-nav-drawer");
  const toggle = document.getElementById("mobile-menu-toggle");
  if (!drawer || !toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080) closeMobileMenu();
  });
}

/* ==========================================================================
   MATRIZ INTERACTIVA DE PÍXELES (<CANVAS> 60FPS + PARTÍCULAS + RESCAN)
   ========================================================================== */

function setupSkillPixelMatrix() {
  const card = document.getElementById("skill-matrix-card");
  const canvas = document.getElementById("skill-matrix-canvas");
  const legendGrid = document.getElementById("matrix-legend-grid");
  const rescanBtn = document.getElementById("matrix-rescan-btn");
  const mainValEl = document.getElementById("matrix-main-value");
  const mainUnitEl = document.getElementById("matrix-main-unit");
  const statusLineEl = document.getElementById("matrix-status-line");
  const footerTextEl = document.getElementById("matrix-footer-text");
  const modeBtns = document.querySelectorAll(".matrix-mode-btn");

  if (!card || !canvas || !legendGrid) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    width: 800,
    height: 144,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    hoveredIdx: -1,
    lockedIdx: -1,
    mode: "all",
    isScanning: false,
    scanPhase: "idle", // "collapse" | "sweep" | "idle"
    scanStart: 0,
    scanProgress: 1,
    lastPathIdx: -1,
    inView: true,
    lastTime: performance.now(),
    particles: [],
    segmentBounds: [],
    items: SKILL_MATRIX_ITEMS.map((item, idx) => ({
      ...item,
      currentWeight: item.weight,
      targetWeight: item.weight,
      focusAlpha: 1,
      hoverMix: 0,
      isShrinking: false,
      runners: Array.from({ length: 5 }, (_, k) => {
        const seed = (idx + 1) * 13 + (k + 1) * 29;
        const angle = ((seed * 47) % 360) * (Math.PI / 180);
        const speed = 0.22 + ((seed * 19) % 18) * 0.014;
        return {
          u: ((seed * 31) % 84) / 100 + 0.08,
          v: ((seed * 53) % 76) / 100 + 0.12,
          vu: Math.cos(angle) * speed * 1.15,
          vv: Math.sin(angle) * speed * 1.35,
          brightness: 0.82 + (k % 3) * 0.09,
        };
      }),
    })),
  };

  // Renderizar grilla 3x4 inferior (10 tecnologías core + 2 base Junior)
  legendGrid.innerHTML = state.items
    .map(
      (item, idx) => `
      <button type="button" class="matrix-legend-item" role="listitem" data-skill-idx="${idx}">
        <span class="matrix-legend-left">
          <span class="matrix-skill-chip" style="color: ${item.hex}; background-color: rgba(${item.rgb[0]}, ${item.rgb[1]}, ${item.rgb[2]}, 0.12);">${item.code}</span>
          <span class="matrix-skill-name">${item.name}</span>
        </span>
        <span class="matrix-skill-right">
          ${item.isBasic ? `<span class="matrix-basic-tag">BÁSICO</span>` : ""}
          <span class="matrix-skill-val" data-skill-val="${idx}">${item.score}%</span>
        </span>
      </button>
    `
    )
    .join("");

  const legendButtons = Array.from(legendGrid.querySelectorAll(".matrix-legend-item"));
  const legendChips = Array.from(legendGrid.querySelectorAll(".matrix-skill-chip"));
  const legendValueEls = Array.from(legendGrid.querySelectorAll("[data-skill-val]"));

  function syncMatrixChipThemeColors() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    legendChips.forEach((chip, idx) => {
      const item = state.items[idx];
      if (!item) return;
      const tRgb = getThemeRgb(item.rgb, isLight);
      chip.style.color = rgbToCssHex(tRgb);
      chip.style.backgroundColor = `rgba(${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}, ${isLight ? 0.15 : 0.12})`;
    });
  }

  function getActiveIdx() {
    return state.hoveredIdx !== -1 ? state.hoveredIdx : state.lockedIdx;
  }

  function syncLegendAndStatus() {
    const activeIdx = getActiveIdx();
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    legendButtons.forEach((btn, idx) => {
      const item = state.items[idx];
      const isHiddenByMode = item.targetWeight === 0;
      const isActive = activeIdx === idx;
      const isMuted = isHiddenByMode || (activeIdx !== -1 && !isActive);
      btn.classList.toggle("is-highlighted", isActive);
      btn.classList.toggle("is-muted", isMuted);
    });

    if (state.isScanning || !statusLineEl) return;

    if (activeIdx !== -1) {
      const item = state.items[activeIdx];
      const dotHex = rgbToCssHex(getThemeRgb(item.rgb, isLight));
      const levelNote = item.isBasic ? " · Nivel Básico" : "";
      statusLineEl.innerHTML = `
        <span class="matrix-status-dot" style="background-color: ${dotHex};"></span>
        <span class="matrix-status-name">${item.name}</span>
        <span class="matrix-status-metric">${item.score}%${levelNote} · ${item.code}</span>
        <span>${item.detail}</span>
      `;
    } else if (state.mode === "backend-data") {
      statusLineEl.innerHTML = `
        <span class="status-dot"></span>
        <span>Enfoque activo: <strong>Backend, Bases de Datos &amp; Analítica</strong> (7 bloques aislados).</span>
      `;
    } else if (state.mode === "frontend-ai") {
      statusLineEl.innerHTML = `
        <span class="status-dot"></span>
        <span>Enfoque activo: <strong>Frontend Tipado, Ecosistema JS, IA &amp; DevOps</strong> (5 bloques aislados).</span>
      `;
    } else {
      statusLineEl.innerHTML = `
        <span class="status-dot"></span>
        <span>Pasa el cursor sobre cualquier recuadro de píxeles o habilidad para inspeccionar su nivel y aplicación.</span>
      `;
    }
  }

  function updateHeadlineNumbers(progressMultiplier) {
    const activeItems = state.items.filter((it) => it.currentWeight > 0.2);
    const coreActive = activeItems.filter((it) => !it.isBasic);
    const pool = coreActive.length > 0 ? coreActive : activeItems;
    const count = state.items.filter((it) => it.targetWeight > 0).length;
    const avg =
      pool.length > 0
        ? pool.reduce((acc, it) => acc + it.score * it.currentWeight, 0) /
          pool.reduce((acc, it) => acc + it.currentWeight, 0)
        : 0;
    const shownAvg = (avg * progressMultiplier).toFixed(1);

    if (mainValEl) mainValEl.textContent = `${shownAvg}%`;
    if (mainUnitEl) {
      mainUnitEl.textContent =
        count === state.items.length
          ? "dominio en 10 tecnologías core · +2 base Jr"
          : `dominio ponderado · ${count} de ${state.items.length} bloques activos`;
    }

    legendValueEls.forEach((el, idx) => {
      const it = state.items[idx];
      if (it.targetWeight === 0 && it.currentWeight < 0.3) {
        el.textContent = "—";
      } else {
        const val = Math.round(it.score * progressMultiplier);
        el.textContent = `${val}%`;
      }
    });
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return false;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = Math.round(rect.width * nextDpr);
    const nextH = Math.round(144 * nextDpr);
    state.width = rect.width;
    state.height = 144;
    state.dpr = nextDpr;
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW;
      canvas.height = nextH;
      return true;
    }
    return false;
  }

  function triggerRescan(fromScratch) {
    if (prefersReduced) {
      state.scanProgress = 1;
      state.isScanning = false;
      updateHeadlineNumbers(1);
      syncLegendAndStatus();
      return;
    }
    state.isScanning = true;
    state.scanPhase = fromScratch ? "sweep" : "collapse";
    state.scanStart = performance.now();
    if (fromScratch) state.scanProgress = 0.02;
    if (rescanBtn) rescanBtn.classList.add("is-scanning");
  }

  function applyMode(newMode) {
    state.mode = newMode;
    state.lockedIdx = -1;

    modeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-matrix-mode") === newMode);
    });

    state.items.forEach((item) => {
      if (newMode === "all") {
        item.targetWeight = item.weight;
      } else {
        item.targetWeight = item.group === newMode ? item.weight : 0;
      }
    });

    if (footerTextEl) {
      if (newMode === "backend-data") {
        footerTextEl.textContent = "Aislando Python, Django, SQL, FastAPI, Power BI, Excel/Tableau y bases en Spring/.NET.";
      } else if (newMode === "frontend-ai") {
        footerTextEl.textContent = "Aislando JavaScript/TS, Vue 3/React, LangChain RAG, Docker/Git y bases en Node.js/Express.";
      } else {
        footerTextEl.textContent = "10 tecnologías core verificadas + 2 ecosistemas Junior con conocimientos básicos.";
      }
    }

    if (prefersReduced) {
      state.items.forEach((it) => {
        it.currentWeight = it.targetWeight;
      });
      updateHeadlineNumbers(1);
    }
    syncLegendAndStatus();
  }

  function drawRoundedRectPath(context, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    context.beginPath();
    context.moveTo(x + radius, y);
    context.lineTo(x + w - radius, y);
    context.quadraticCurveTo(x + w, y, x + w, y + radius);
    context.lineTo(x + w, y + h - radius);
    context.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    context.lineTo(x + radius, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - radius);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
    context.closePath();
  }

  function drawSegmentStroke(context, x, y, w, h, rLeft, rRight) {
    const rl = Math.min(rLeft, w / 2, h / 2);
    const rr = Math.min(rRight, w / 2, h / 2);
    context.beginPath();
    context.moveTo(x + rl, y);
    context.lineTo(x + w - rr, y);
    if (rr > 0) context.quadraticCurveTo(x + w, y, x + w, y + rr);
    else context.lineTo(x + w, y);
    context.lineTo(x + w, y + h - rr);
    if (rr > 0) context.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    else context.lineTo(x + w, y + h);
    context.lineTo(x + rl, y + h);
    if (rl > 0) context.quadraticCurveTo(x, y + h, x, y + h - rl);
    else context.lineTo(x, y + h);
    context.lineTo(x, y + rl);
    if (rl > 0) context.quadraticCurveTo(x, y, x + rl, y);
    else context.lineTo(x, y);
    context.closePath();
    context.stroke();
  }

  function spawnDisintegrationParticles(segX0, segX1, barTop, barHeight, item, isLight) {
    if (prefersReduced || state.particles.length > 260) return;
    const tRgb = getThemeRgb(item.rgb, isLight);
    const count = 4;
    for (let i = 0; i < count; i++) {
      const px = segX1 - Math.random() * Math.min(18, Math.max(4, segX1 - segX0));
      const py = barTop + 6 + Math.random() * (barHeight - 12);
      const isAccent = Math.random() < 0.35;
      state.particles.push({
        x: px,
        y: py,
        vx: (Math.random() - 0.5) * 16,
        vy: -(24 + Math.random() * 48),
        life: 0,
        maxLife: 0.45 + Math.random() * 0.45,
        r: isAccent ? (isLight ? 29 : 255) : tRgb[0],
        g: isAccent ? (isLight ? 29 : 255) : tRgb[1],
        b: isAccent ? (isLight ? 31 : 255) : tRgb[2],
      });
    }
  }

  function renderFrame(now) {
    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;

    // Actualizar animación de Rescan
    if (state.isScanning) {
      const elapsed = now - state.scanStart;
      if (state.scanPhase === "collapse") {
        const t = Math.min(elapsed / 280, 1);
        state.scanProgress = 1 - t * 0.96;
        updateHeadlineNumbers(state.scanProgress);
        if (statusLineEl) {
          statusLineEl.innerHTML = `<span class="matrix-status-name">Reiniciando matriz</span><span class="matrix-status-path">~/stack/clearing-buffers...</span>`;
        }
        if (t >= 1) {
          state.scanPhase = "sweep";
          state.scanStart = now;
        }
      } else if (state.scanPhase === "sweep") {
        const duration = 1850;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 2.6);
        state.scanProgress = 0.04 + eased * 0.96;
        updateHeadlineNumbers(state.scanProgress);

        const pathIdx = Math.min(
          Math.floor(t * MATRIX_SCAN_PATHS.length),
          MATRIX_SCAN_PATHS.length - 1
        );
        if (pathIdx !== state.lastPathIdx && statusLineEl) {
          state.lastPathIdx = pathIdx;
          statusLineEl.innerHTML = `<span class="matrix-status-name">Calculando</span><span class="matrix-status-path">${MATRIX_SCAN_PATHS[pathIdx]}</span>`;
        }

        if (t >= 1) {
          state.isScanning = false;
          state.scanPhase = "idle";
          state.scanProgress = 1;
          state.lastPathIdx = -1;
          if (rescanBtn) rescanBtn.classList.remove("is-scanning");
          updateHeadlineNumbers(1);
          syncLegendAndStatus();
        }
      }
    }

    const isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
    const activeIdx = getActiveIdx();
    let weightsChanging = false;

    state.items.forEach((item, idx) => {
      const diff = item.targetWeight - item.currentWeight;
      if (Math.abs(diff) > 0.03) {
        weightsChanging = true;
        if (diff < 0) {
          item.isShrinking = true;
          item.currentWeight = Math.max(item.targetWeight, item.currentWeight - dt * 12.5);
        } else {
          item.isShrinking = false;
          item.currentWeight = Math.min(item.targetWeight, item.currentWeight + dt * 16.0);
        }
      } else {
        item.currentWeight = item.targetWeight;
        item.isShrinking = false;
      }

      const unfocusedFloor = isLightTheme ? 0.48 : 0.24;
      const targetAlpha = activeIdx === -1 ? 1 : activeIdx === idx ? 1 : unfocusedFloor;
      item.focusAlpha += (targetAlpha - item.focusAlpha) * Math.min(1, dt * 14);

      const targetHover = activeIdx === idx ? 1 : 0;
      item.hoverMix += (targetHover - item.hoverMix) * Math.min(1, dt * 11);

      if (!prefersReduced) {
        item.runners.forEach((runner) => {
          runner.u += runner.vu * dt;
          runner.v += runner.vv * dt;
          if (runner.u < 0.04) {
            runner.u = 0.04;
            runner.vu = Math.abs(runner.vu);
          } else if (runner.u > 0.96) {
            runner.u = 0.96;
            runner.vu = -Math.abs(runner.vu);
          }
          if (runner.v < 0.08) {
            runner.v = 0.08;
            runner.vv = Math.abs(runner.vv);
          } else if (runner.v > 0.92) {
            runner.v = 0.92;
            runner.vv = -Math.abs(runner.vv);
          }
        });
      }
    });

    if (weightsChanging && !state.isScanning) {
      updateHeadlineNumbers(1);
      if (statusLineEl && activeIdx === -1) {
        const shrinkingItem = state.items.find((it) => it.isShrinking);
        if (shrinkingItem) {
          statusLineEl.innerHTML = `<span class="matrix-status-name">Filtrando módulos</span><span class="matrix-status-path">~/stack/compactando-${shrinkingItem.code.toLowerCase()}...</span>`;
        }
      }
    } else if (!weightsChanging && !state.isScanning && activeIdx === -1) {
      // Asegurar mensaje limpio al terminar compactación
      if (statusLineEl && statusLineEl.textContent.includes("Filtrando módulos")) {
        syncLegendAndStatus();
      }
    }

    // Geometría de barra y grilla de píxeles
    const W = state.width;
    const H = state.height;
    const barTop = 28;
    const barHeight = 108;
    const barLeft = 2;
    const barWidth = Math.max(120, W - 4);
    const barRadius = 13;

    const cell = 3.6;
    const gap = 2.4;
    const pitch = cell + gap;
    const padX = 7;
    const padY = 6;
    const cols = Math.floor((barWidth - padX * 2 + gap) / pitch);
    const rows = Math.floor((barHeight - padY * 2 + gap) / pitch);
    const gridStartX = barLeft + (barWidth - (cols * pitch - gap)) / 2;
    const gridStartY = barTop + (barHeight - (rows * pitch - gap)) / 2;

    ctx.save();
    ctx.scale(state.dpr, state.dpr);
    ctx.clearRect(0, 0, W, H);

    // 1. Pista base redondeada y matriz completa de puntos (oscura o clara según tema)
    ctx.save();
    drawRoundedRectPath(ctx, barLeft, barTop, barWidth, barHeight, barRadius);
    ctx.fillStyle = isLightTheme ? "#F4F4F8" : "#0B0B0D";
    ctx.fill();
    ctx.clip();

    ctx.fillStyle = isLightTheme ? "#E5E5EE" : "#19191E";
    for (let c = 0; c < cols; c++) {
      const cx = gridStartX + c * pitch;
      for (let r = 0; r < rows; r++) {
        const cy = gridStartY + r * pitch;
        ctx.fillRect(cx, cy, cell, cell);
      }
    }

    // 2. Calcular límites horizontales de los recuadros activos (capacidad total = 100 unidades)
    const totalCapacity = 100;
    const visibleSegments = [];
    let cursorPx = barLeft;

    state.items.forEach((item, idx) => {
      const effectiveW = item.currentWeight * state.scanProgress;
      if (effectiveW <= 0.05) return;
      const widthPx = (effectiveW / totalCapacity) * barWidth;
      const x0 = cursorPx;
      const x1 = cursorPx + widthPx;
      cursorPx = x1;
      visibleSegments.push({ item, idx, x0, x1, widthPx, tRgb: getThemeRgb(item.rgb, isLightTheme) });
    });

    state.segmentBounds = visibleSegments.map((s) => ({
      idx: s.idx,
      x0: s.x0,
      x1: s.x1,
      y0: barTop,
      y1: barTop + barHeight,
    }));

    const frontierX = cursorPx;
    const tSec = prefersReduced ? 0 : now * 0.001;

    // 3. Pintar tinte interior y calcular posiciones de paquetes de datos móviles (runners) por segmento
    visibleSegments.forEach((seg) => {
      const { item, x0, x1, widthPx, tRgb } = seg;
      const [cr, cg, cb] = tRgb;
      const baseTint = isLightTheme ? 0.12 + 0.12 * item.hoverMix : 0.06 + 0.09 * item.hoverMix;

      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${(baseTint * item.focusAlpha).toFixed(3)})`;
      ctx.fillRect(x0, barTop, widthPx, barHeight);

      const cMin = Math.max(0, Math.ceil((x0 - gridStartX) / pitch));
      const cMax = Math.min(cols - 1, Math.floor((x1 - gridStartX) / pitch));
      const colSpan = Math.max(1, cMax - cMin);

      seg.runnerCells = item.runners.map((rn) => {
        const headC = cMin + Math.round(rn.u * colSpan);
        const headR = 1 + Math.round(rn.v * Math.max(1, rows - 3));
        const tailC = headC - Math.sign(rn.vu || 1);
        const tailR = headR - Math.sign(rn.vv || 1);
        return { headC, headR, tailC, tailR, brightness: rn.brightness };
      });

      // Núcleo especular móvil cuando el recuadro está activo (hover/click)
      seg.specC = cMin + (0.5 + 0.34 * Math.sin(tSec * 1.9 + seg.idx * 1.3)) * colSpan;
      seg.specR = (0.52 + 0.32 * Math.cos(tSec * 1.5 + seg.idx * 2.1)) * (rows - 1);

      if (item.isShrinking) {
        spawnDisintegrationParticles(x0, x1, barTop, barHeight, item, isLightTheme);
      }
    });

    // Celdas dinámicas en movimiento continuo dentro de cada recuadro
    for (let c = 0; c < cols; c++) {
      const cx = gridStartX + c * pitch;
      const center = cx + cell * 0.5;
      if (center > frontierX) break;

      let matchedSeg = null;
      for (let s = 0; s < visibleSegments.length; s++) {
        if (center >= visibleSegments[s].x0 && center <= visibleSegments[s].x1) {
          matchedSeg = visibleSegments[s];
          break;
        }
      }
      if (!matchedSeg) continue;

      const { item, idx, x1, runnerCells, specC, specR, tRgb } = matchedSeg;
      const hMix = item.hoverMix;
      const distScanFront = state.isScanning ? frontierX - center : 999;
      const scanHot = distScanFront >= 0 && distScanFront < 38 ? Math.pow(1 - distScanFront / 38, 1.5) : 0;
      const shrinkDist = item.isShrinking ? x1 - center : 999;
      const shrinkHot = shrinkDist >= 0 && shrinkDist < 14 ? Math.pow(1 - shrinkDist / 14, 1.4) : 0;

      const dirX = (idx % 2 === 0 ? 1 : -1) * (1.35 + (idx % 3) * 0.28);
      const dirY = (idx % 3 === 0 ? -1 : 1) * (1.15 + (idx % 2) * 0.35);

      for (let r = 0; r < rows; r++) {
        const hash = (((c + 11) * 73856093) ^ ((r + 7) * 19349663) ^ ((idx + 3) * 83492791)) >>> 0;
        const rand = (hash % 1000) / 1000;

        // Campo de ondas 2D en movimiento continuo + grano espacial para bordes pixelados vivos
        const w1 = Math.sin(c * 0.36 - tSec * dirX * 2.15 + idx * 1.9);
        const w2 = Math.cos(r * 0.44 + tSec * dirY * 1.8 + c * 0.16 - idx * 2.4);
        const w3 = Math.sin((c * 0.24 - r * 0.31) + tSec * 2.5 + idx * 1.1);
        const waveNorm = (w1 + w2 + w3 + 3) / 6;
        const flowField = waveNorm * 0.75 + rand * 0.25;

        // Umbral por fila: bordes densos y menor densidad interior para bloques de nivel básico Junior
        const basicOffset = item.isBasic ? 0.11 : 0;
        let cutoff = (isLightTheme ? 0.56 : 0.61) + basicOffset - hMix * 0.33;
        if (r === 0 || r === rows - 1) {
          cutoff = 0.21 + basicOffset * 0.45 - hMix * 0.12;
        } else if (r === 1 || r === rows - 2) {
          cutoff = (isLightTheme ? 0.41 : 0.45) + basicOffset * 0.7 - hMix * 0.22;
        }

        // Comprobar si pasa un paquete de datos móvil (runner) por esta celda (c, r)
        let runnerBoost = 0;
        for (let k = 0; k < runnerCells.length; k++) {
          const rc = runnerCells[k];
          if (c === rc.headC && r === rc.headR) {
            runnerBoost = Math.max(runnerBoost, rc.brightness);
          } else if (c === rc.tailC && r === rc.tailR) {
            runnerBoost = Math.max(runnerBoost, rc.brightness * (isLightTheme ? 0.68 : 0.48));
          }
        }

        // Brillo especular móvil en hover (núcleo activo que recorre el bloque)
        let hoverSpec = 0;
        if (hMix > 0.02) {
          const dc = c - specC;
          const dr = r - specR;
          const dist = Math.sqrt(dc * dc + dr * dr);
          if (dist < 6.5) {
            hoverSpec = Math.pow(1 - dist / 6.5, 1.7) * 0.48 * hMix;
          }
        }

        const whiteMix = Math.min(1, Math.max(scanHot, shrinkHot, hoverSpec));
        const isLitByWave = flowField >= cutoff;
        const isLitByFront = whiteMix > 0.16;

        if (!isLitByWave && runnerBoost === 0 && !isLitByFront) continue;

        let intensity = isLightTheme ? 0.58 : 0.25;
        if (isLitByWave) {
          const excess = Math.min(1, (flowField - cutoff) / Math.max(0.12, 1 - cutoff));
          intensity = isLightTheme ? 0.62 + excess * 0.38 : 0.26 + excess * 0.72;
          if (r === 0 || r === rows - 1) {
            intensity = Math.max(intensity, isLightTheme ? 0.84 * waveNorm + 0.16 : 0.72 * waveNorm + 0.25);
          }
        }
        intensity = Math.max(intensity, runnerBoost);

        let alpha = Math.min(1, intensity * item.focusAlpha * (1 + 0.24 * hMix));
        if (whiteMix > 0) alpha = Math.max(alpha, whiteMix * 0.98);

        const [pr, pg, pb] = mixHighlightRgb(tRgb, whiteMix, isLightTheme);

        ctx.fillStyle = `rgba(${pr}, ${pg}, ${pb}, ${alpha.toFixed(3)})`;
        ctx.fillRect(cx, gridStartY + r * pitch, cell, cell);
      }
    }

    // 4. Bordes perimetrales finos de cada recuadro + halo sutil en hover + etiquetas PY/DJ/etc.
    visibleSegments.forEach((seg, vIdx) => {
      const { item, idx, x0, x1, widthPx, tRgb } = seg;
      const isFirst = vIdx === 0;
      const isLast = vIdx === visibleSegments.length - 1;
      const isFocused = activeIdx === idx;
      const hMix = item.hoverMix;
      const strokeAlpha = (isLightTheme ? 0.86 + 0.14 * hMix : 0.68 + 0.3 * hMix) * item.focusAlpha;

      ctx.save();
      if (hMix > 0.08) {
        ctx.shadowColor = `rgba(${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}, ${(0.48 * hMix).toFixed(3)})`;
        ctx.shadowBlur = 10 * hMix;
      }
      ctx.lineWidth = (isLightTheme ? 1.35 : 1.15) + 0.5 * hMix;
      ctx.strokeStyle = `rgba(${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}, ${strokeAlpha.toFixed(3)})`;
      drawSegmentStroke(
        ctx,
        x0 + 0.6,
        barTop + 0.6,
        Math.max(2, widthPx - 1.2),
        barHeight - 1.2,
        isFirst ? barRadius - 1 : 0,
        isLast ? barRadius - 1 : 0
      );
      ctx.restore();

      if (item.isShrinking) {
        ctx.fillStyle = isLightTheme ? "rgba(29, 29, 31, 0.85)" : "rgba(255, 255, 255, 0.95)";
        ctx.fillRect(x1 - 2, barTop + 1, 2.2, barHeight - 2);
      }

      // Píldora de código (PY, DJ, SQL...) dentro del recuadro
      if (widthPx >= 28 && state.scanProgress > 0.35) {
        ctx.font = '600 10px "SF Mono", "JetBrains Mono", monospace';
        const textW = ctx.measureText(item.code).width;
        const pillW = textW + 10;
        const pillH = 18;
        const px = x0 + (widthPx - pillW) / 2;
        const py = barTop + (barHeight - pillH) / 2;

        ctx.fillStyle = isLightTheme
          ? `rgba(255, 255, 255, ${(0.95 * Math.max(0.75, item.focusAlpha)).toFixed(3)})`
          : `rgba(11, 11, 13, ${(0.84 * Math.max(0.55, item.focusAlpha)).toFixed(3)})`;
        drawRoundedRectPath(ctx, px, py, pillW, pillH, 4);
        ctx.fill();

        ctx.lineWidth = isLightTheme ? 1.2 : 1;
        ctx.strokeStyle = `rgba(${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}, ${((isLightTheme ? 0.85 : 0.65) * item.focusAlpha).toFixed(3)})`;
        ctx.stroke();

        ctx.fillStyle = isLightTheme
          ? `rgba(${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}, ${Math.max(0.72, item.focusAlpha).toFixed(3)})`
          : isFocused
          ? "#FFFFFF"
          : `rgba(245, 245, 247, ${Math.max(0.35, item.focusAlpha).toFixed(3)})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.code, x0 + widthPx / 2, barTop + barHeight / 2 + 0.5);
      }
    });

    ctx.restore(); // Fin de clip interno de la barra

    // Borde estructural externo de la pista completa
    ctx.lineWidth = 1;
    ctx.strokeStyle = isLightTheme ? "#CFCFD8" : "#252529";
    drawRoundedRectPath(ctx, barLeft + 0.5, barTop + 0.5, barWidth - 1, barHeight - 1, barRadius);
    ctx.stroke();

    // 5. Partículas cuadradas ascendentes (desintegración por encima de la barra)
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = Math.pow(1 - p.life / p.maxLife, 1.3);
      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha.toFixed(3)})`;
      ctx.fillRect(p.x, p.y, 3.4, 3.4);
    }

    ctx.restore();

    if (state.inView || state.isScanning || weightsChanging || state.particles.length > 0) {
      requestAnimationFrame(renderFrame);
    }
  }

  // Eventos sobre Canvas (Spotlight por recuadro)
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let found = -1;
    for (let i = 0; i < state.segmentBounds.length; i++) {
      const b = state.segmentBounds[i];
      if (mx >= b.x0 && mx <= b.x1 && my >= b.y0 && my <= b.y1) {
        found = b.idx;
        break;
      }
    }
    if (found !== state.hoveredIdx) {
      state.hoveredIdx = found;
      syncLegendAndStatus();
    }
  });

  canvas.addEventListener("mouseleave", () => {
    if (state.hoveredIdx !== -1) {
      state.hoveredIdx = -1;
      syncLegendAndStatus();
    }
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (let i = 0; i < state.segmentBounds.length; i++) {
      const b = state.segmentBounds[i];
      if (mx >= b.x0 && mx <= b.x1 && my >= b.y0 && my <= b.y1) {
        state.lockedIdx = state.lockedIdx === b.idx ? -1 : b.idx;
        syncLegendAndStatus();
        return;
      }
    }
    state.lockedIdx = -1;
    syncLegendAndStatus();
  });

  // Eventos sobre Grilla 3x3 (Spotlight bidireccional)
  legendButtons.forEach((btn, idx) => {
    btn.addEventListener("mouseenter", () => {
      if (state.items[idx].targetWeight === 0) return;
      state.hoveredIdx = idx;
      syncLegendAndStatus();
    });
    btn.addEventListener("mouseleave", () => {
      state.hoveredIdx = -1;
      syncLegendAndStatus();
    });
    btn.addEventListener("focus", () => {
      if (state.items[idx].targetWeight === 0) return;
      state.hoveredIdx = idx;
      syncLegendAndStatus();
    });
    btn.addEventListener("blur", () => {
      state.hoveredIdx = -1;
      syncLegendAndStatus();
    });
    btn.addEventListener("click", () => {
      if (state.items[idx].targetWeight === 0) {
        applyMode("all");
      }
      state.lockedIdx = state.lockedIdx === idx ? -1 : idx;
      syncLegendAndStatus();
    });
  });

  if (rescanBtn) {
    rescanBtn.addEventListener("click", () => triggerRescan(false));
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyMode(btn.getAttribute("data-matrix-mode") || "all");
    });
  });

  resizeCanvas();
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      if (resizeCanvas()) {
        state.lastTime = performance.now();
        requestAnimationFrame(renderFrame);
      }
    });
    ro.observe(canvas);
  } else {
    window.addEventListener("resize", () => {
      if (resizeCanvas()) {
        state.lastTime = performance.now();
        requestAnimationFrame(renderFrame);
      }
    });
  }

  let hasInitialScanned = false;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasInView = state.inView;
          state.inView = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!hasInitialScanned) {
              hasInitialScanned = true;
              triggerRescan(true);
            }
            if (!wasInView) {
              state.lastTime = performance.now();
              requestAnimationFrame(renderFrame);
            }
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(card);
  } else {
    triggerRescan(true);
  }

  syncMatrixChipThemeColors();
  updateHeadlineNumbers(1);
  syncLegendAndStatus();
  requestAnimationFrame(renderFrame);

  window.addEventListener("portfolio-theme-change", () => {
    syncMatrixChipThemeColors();
    syncLegendAndStatus();
    state.lastTime = performance.now();
    requestAnimationFrame(renderFrame);
  });
}

/* ==========================================================================
   INTERRUPTOR ANIMADO DE TEMA EN ENJAMBRE DE PÍXELES (VIDEO 8 · 50MS SPEC)
   ========================================================================== */

let togglePortfolioTheme = () => {};

function buildThemeGlyphPairs() {
  // 1. Sol pixelado (núcleo redondeado 7x7 + 8 rayos cardinales y diagonales)
  const sunPts = [];
  for (let gy = -3; gy <= 3; gy++) {
    for (let gx = -3; gx <= 3; gx++) {
      if (Math.abs(gx) === 3 && Math.abs(gy) === 3) continue;
      if (Math.abs(gx) === 3 && Math.abs(gy) === 2) continue;
      if (Math.abs(gx) === 2 && Math.abs(gy) === 3) continue;
      sunPts.push({ x: gx, y: gy, alpha: 0.96 });
    }
  }
  const sunRays = [
    [0, -5], [0, -6],
    [0, 5], [0, 6],
    [-5, 0], [-6, 0],
    [5, 0], [6, 0],
    [-4, -4], [-5, -5],
    [4, -4], [5, -5],
    [-4, 4], [-5, 5],
    [4, 4], [5, 5],
  ];
  sunRays.forEach(([rx, ry]) => sunPts.push({ x: rx, y: ry, alpha: 0.92 }));

  // 2. Luna creciente + cara oculta checkerboard dither + 3 estrellas pixeladas
  const moonPts = [];
  for (let gy = -6; gy <= 6; gy++) {
    for (let gx = -6; gx <= 6; gx++) {
      const dxOut = gx + 0.8;
      const dyOut = gy - 0.6;
      const inOuter = dxOut * dxOut + dyOut * dyOut <= 4.65 * 4.65;
      if (!inOuter) continue;

      const dxCut = gx - 1.45;
      const dyCut = gy + 1.45;
      const inCut = dxCut * dxCut + dyCut * dyCut <= 3.85 * 3.85;

      if (!inCut) {
        moonPts.push({ x: gx, y: gy, alpha: 1.0 });
      } else if (dxOut * dxOut + dyOut * dyOut <= 4.35 * 4.35 && ((gx + gy) & 1) === 0) {
        moonPts.push({ x: gx, y: gy, alpha: 0.22 });
      }
    }
  }
  const moonStars = [
    { x: 4, y: -4, alpha: 0.98 },
    { x: 3, y: -4, alpha: 0.55 },
    { x: 5, y: -4, alpha: 0.55 },
    { x: 4, y: -5, alpha: 0.55 },
    { x: 4, y: -3, alpha: 0.55 },
    { x: 1, y: -6, alpha: 0.78 },
    { x: 6, y: -1, alpha: 0.68 },
  ];
  moonStars.forEach((st) => moonPts.push(st));

  const byAngle = (a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x);
  sunPts.sort(byAngle);
  moonPts.sort(byAngle);

  const count = Math.max(sunPts.length, moonPts.length);
  const pairs = [];
  for (let i = 0; i < count; i++) {
    const m = moonPts[i % moonPts.length];
    const s = sunPts[i % sunPts.length];
    const seed = ((i + 1) * 73856093) >>> 0;
    pairs.push({
      mx: m.x,
      my: m.y,
      ma: m.alpha,
      sx: s.x,
      sy: s.y,
      sa: s.alpha,
      delay: ((seed % 100) / 100) * 0.24,
      swirlAngle: ((seed >> 5) % 628) / 100,
      swirlRadius: 2.2 + (((seed >> 11) % 100) / 100) * 3.8,
    });
  }
  return pairs;
}

function pointOnRoundedSquare(cx, cy, half, cornerRadius, angle) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const inner = Math.max(0, half - cornerRadius);
  const scale = half / Math.max(Math.abs(dx), Math.abs(dy), 1e-5);
  const qx = dx * scale;
  const qy = dy * scale;

  if (Math.abs(qx) > inner && Math.abs(qy) > inner) {
    const cx0 = Math.sign(dx) * inner;
    const cy0 = Math.sign(dy) * inner;
    const b = dx * cx0 + dy * cy0;
    const c = cx0 * cx0 + cy0 * cy0 - cornerRadius * cornerRadius;
    const disc = Math.max(0, b * b - c);
    const t = b + Math.sqrt(disc);
    return { x: cx + dx * t, y: cy + dy * t };
  }
  return { x: cx + qx, y: cy + qy };
}

function setupPixelThemeSwitch() {
  const btn = document.getElementById("theme-toggle-btn");
  const canvas = document.getElementById("theme-toggle-canvas");
  if (!btn || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const glyphPairs = buildThemeGlyphPairs();
  const cssW = 84;
  const cssH = 48;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio_theme") || "dark";
  } catch (_) {}
  const initialIsLight = savedTheme === "light";

  const state = {
    isLight: initialIsLight,
    progress: initialIsLight ? 1 : 0, // 0 = Dark (Luna izquierda), 1 = Light (Sol derecha)
    animFrom: initialIsLight ? 1 : 0,
    animTo: initialIsLight ? 1 : 0,
    animStart: 0,
    isAnimating: false,
    hoverActive: false,
    pointerAngle: initialIsLight ? -0.68 : 2.18,
    currentArcAngle: initialIsLight ? -0.68 : 2.18,
    rafRunning: false,
    lastTime: performance.now(),
  };

  function applyDomTheme(isLight, animateSurface) {
    const root = document.documentElement;
    if (animateSurface && !prefersReduced) {
      root.classList.add("theme-transitioning");
      setTimeout(() => root.classList.remove("theme-transitioning"), 480);
    }
    if (isLight) {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    btn.setAttribute("aria-checked", String(isLight));
    try {
      localStorage.setItem("portfolio_theme", isLight ? "light" : "dark");
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("portfolio-theme-change"));
  }

  applyDomTheme(state.isLight, false);

  function roundRect(x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function shortestAngleDelta(from, to) {
    let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  }

  function startLoop() {
    if (state.rafRunning) return;
    state.rafRunning = true;
    state.lastTime = performance.now();
    requestAnimationFrame(drawSwitch);
  }

  function drawSwitch(now) {
    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;

    if (state.isAnimating) {
      const duration = prefersReduced ? 10 : 520;
      const rawT = Math.min((now - state.animStart) / duration, 1);
      const eased = rawT < 0.5
        ? 4 * rawT * rawT * rawT
        : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
      state.progress = lerp(state.animFrom, state.animTo, eased);
      if (rawT >= 1) {
        state.progress = state.animTo;
        state.isAnimating = false;
      }
    }

    const p = state.progress;

    // Geometría centrada en canvas 84x48 (pista 66x32, margen 9x8 para resplandor externo)
    const trackX = 9;
    const trackY = 8;
    const trackW = 66;
    const trackH = 32;
    const trackR = 11.5;

    const thumbSize = 26;
    const thumbR = 8.5;
    const thumbX = lerp(trackX + 3, trackX + trackW - thumbSize - 3, p);
    const thumbY = trackY + 3;
    const thumbCx = thumbX + thumbSize / 2;
    const thumbCy = thumbY + thumbSize / 2;

    // Ángulo objetivo del arco luminoso orbital
    const restDarkAngle = 2.18; // Abajo-izquierda (Luna)
    const restLightAngle = -0.68; // Arriba-derecha (Sol)
    let targetAngle = lerp(restDarkAngle, restLightAngle, p);
    if (state.hoverActive && !state.isAnimating) {
      const deltaHover = shortestAngleDelta(targetAngle, state.pointerAngle);
      targetAngle += deltaHover * 0.42;
    }

    const angleDiff = shortestAngleDelta(state.currentArcAngle, targetAngle);
    state.currentArcAngle += angleDiff * Math.min(1, dt * 15);

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    // 1. Pista del switch (transición suave carbón #0A0B0E <-> cerámica #EAEAE6)
    const trR = Math.round(lerp(10, 234, p));
    const trG = Math.round(lerp(11, 234, p));
    const trB = Math.round(lerp(14, 230, p));
    const brR = Math.round(lerp(38, 206, p));
    const brG = Math.round(lerp(40, 206, p));
    const brB = Math.round(lerp(48, 200, p));

    roundRect(trackX, trackY, trackW, trackH, trackR);
    ctx.fillStyle = `rgb(${trR}, ${trG}, ${trB})`;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgb(${brR}, ${brG}, ${brB})`;
    ctx.stroke();

    // 2. Color del arco y resplandor (Índigo lunar -> Blanco incandescente -> Ámbar solar)
    const midBoost = Math.sin(p * Math.PI);
    const baseGlowR = lerp(142, 246, p);
    const baseGlowG = lerp(164, 196, p);
    const baseGlowB = lerp(255, 69, p);
    const glowR = Math.round(lerp(baseGlowR, 255, midBoost * 0.85));
    const glowG = Math.round(lerp(baseGlowG, 255, midBoost * 0.85));
    const glowB = Math.round(lerp(baseGlowB, 255, midBoost * 0.85));

    // 3. Botón deslizante (squircle) con halo exterior sutil
    const thR = Math.round(lerp(36, 248, p));
    const thG = Math.round(lerp(39, 246, p));
    const thB = Math.round(lerp(49, 240, p));

    ctx.save();
    ctx.shadowColor = `rgba(${glowR}, ${glowG}, ${glowB}, 0.42)`;
    ctx.shadowBlur = 9;
    roundRect(thumbX, thumbY, thumbSize, thumbH(thumbSize), thumbR);
    ctx.fillStyle = `rgb(${thR}, ${thG}, ${thB})`;
    ctx.fill();
    ctx.restore();

    // Tinte luminoso sutil en el borde del botón hacia donde apunta el arco
    ctx.save();
    roundRect(thumbX, thumbY, thumbSize, thumbSize, thumbR);
    ctx.clip();
    const rimSpotX = thumbCx + Math.cos(state.currentArcAngle) * (thumbSize * 0.45);
    const rimSpotY = thumbCy + Math.sin(state.currentArcAngle) * (thumbSize * 0.45);
    ctx.fillStyle = `rgba(${glowR}, ${glowG}, ${glowB}, ${lerp(0.18, 0.26, p).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(rimSpotX, rimSpotY, thumbSize * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Borde especular fino del botón
    roundRect(thumbX + 0.5, thumbY + 0.5, thumbSize - 1, thumbSize - 1, thumbR - 0.4);
    ctx.lineWidth = 1;
    ctx.strokeStyle = p > 0.5 ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.18)";
    ctx.stroke();

    // 4. Arco neón orbital de ~118° alrededor del perímetro redondeado del botón
    const arcHalf = thumbSize / 2 + 1.5;
    const arcCorner = thumbR + 1.5;
    const steps = 24;
    const halfSpan = 1.02;

    ctx.save();
    ctx.lineCap = "round";
    ctx.shadowColor = `rgba(${glowR}, ${glowG}, ${glowB}, 0.85)`;
    ctx.shadowBlur = 6;

    for (let i = 0; i < steps; i++) {
      const s0 = -1 + (2 * i) / steps;
      const s1 = -1 + (2 * (i + 1)) / steps;
      const sm = (s0 + s1) * 0.5;
      const taper = Math.max(0, 1 - sm * sm);

      const pt0 = pointOnRoundedSquare(thumbCx, thumbCy, arcHalf, arcCorner, state.currentArcAngle + s0 * halfSpan);
      const pt1 = pointOnRoundedSquare(thumbCx, thumbCy, arcHalf, arcCorner, state.currentArcAngle + s1 * halfSpan);

      const coreMix = taper * 0.65;
      const segR = Math.round(lerp(glowR, 255, coreMix));
      const segG = Math.round(lerp(glowG, 255, coreMix));
      const segB = Math.round(lerp(glowB, 255, coreMix));

      ctx.beginPath();
      ctx.moveTo(pt0.x, pt0.y);
      ctx.lineTo(pt1.x, pt1.y);
      ctx.lineWidth = 0.8 + taper * 1.15;
      ctx.strokeStyle = `rgba(${segR}, ${segG}, ${segB}, ${(taper * 0.96).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 5. Enjambre de 53 micro-píxeles (Luna + cara oculta + estrellas <-> Sol + rayos)
    const pxStep = 1.32;
    const pxSize = 1.12;

    for (let i = 0; i < glyphPairs.length; i++) {
      const gp = glyphPairs[i];
      const rawLocal = (p - gp.delay * (1 - Math.abs(2 * p - 1))) / (1 - gp.delay * 0.35);
      const lp = Math.min(1, Math.max(0, p === 0 ? 0 : p === 1 ? 1 : rawLocal));
      const smooth = lp * lp * (3 - 2 * lp);
      const burst = prefersReduced ? 0 : Math.sin(lp * Math.PI);

      const twist = gp.swirlAngle + burst * 1.5;
      const gx = lerp(gp.mx, gp.sx, smooth) + Math.cos(twist) * gp.swirlRadius * burst;
      const gy = lerp(gp.my, gp.sy, smooth) + Math.sin(twist) * gp.swirlRadius * burst;
      const alpha = lerp(gp.ma, gp.sa, smooth);

      // Blanco puro (#FFFFFF) en Luna -> Carbón (#2C2C30) en Sol
      const cR = Math.round(lerp(255, 44, smooth));
      const cG = Math.round(lerp(255, 44, smooth));
      const cB = Math.round(lerp(255, 48, smooth));

      const drawX = thumbCx + gx * pxStep - pxSize / 2;
      const drawY = thumbCy + gy * pxStep - pxSize / 2;

      ctx.fillStyle = `rgba(${cR}, ${cG}, ${cB}, ${alpha.toFixed(3)})`;
      ctx.fillRect(drawX, drawY, pxSize, pxSize);
    }

    ctx.restore();

    const stillSettling = Math.abs(angleDiff) > 0.015;
    if (state.isAnimating || stillSettling || state.hoverActive) {
      requestAnimationFrame(drawSwitch);
    } else {
      state.rafRunning = false;
    }
  }

  function thumbH(size) {
    return size;
  }

  function toggleTheme() {
    state.isLight = !state.isLight;
    state.animFrom = state.progress;
    state.animTo = state.isLight ? 1 : 0;
    state.animStart = performance.now();
    state.isAnimating = true;
    applyDomTheme(state.isLight, true);
    startLoop();
  }

  togglePortfolioTheme = toggleTheme;

  btn.addEventListener("click", toggleTheme);

  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const mx = e.clientX - rect.left + 8;
    const my = e.clientY - rect.top + 7;
    const trackX = 9;
    const trackW = 66;
    const thumbSize = 26;
    const thumbCx = lerp(trackX + 3, trackX + trackW - thumbSize - 3, state.progress) + thumbSize / 2;
    const thumbCy = 8 + 3 + thumbSize / 2;
    state.pointerAngle = Math.atan2(my - thumbCy, mx - thumbCx);
    state.hoverActive = true;
    startLoop();
  });

  btn.addEventListener("mouseleave", () => {
    state.hoverActive = false;
    startLoop();
  });

  startLoop();
}

/* ==========================================================================
   CONSOLA DE TELEMETRÍA & KPIS EN MATRIZ DE PÍXELES (DEV #1 + DATA #2)
   ========================================================================== */

const TELEMETRY_MODES = {
  dev: {
    chartTitle: "Composición Real de Código por Proyecto (4 Sistemas Desarrollados · 46,125 Líneas)",
    pipelineTitle: "Ciclo de una Transacción Full Stack (Recorrido por las 4 Capas)",
    flowBadge: "FLUJO END-TO-END · 4 CAPAS",
    idleHint:
      "Haz clic o pasa el cursor sobre cualquiera de los 4 sistemas desarrollados para inspeccionar el desglose exacto de tecnologías empleadas en su arquitectura.",
    kpis: [
      {
        label: "VOLUMEN DE CÓDIGO REAL",
        badge: "4 PROYECTOS",
        val: "46,125 líneas",
        burstVal: "46,125 líneas",
        sub: "Suma real: Cafetería, Celulares, Gym y HASHI",
        hex: "#4A8FE7",
        rgb: [74, 143, 231],
        curve: [0.42, 0.48, 0.55, 0.52, 0.64, 0.7, 0.68, 0.78, 0.82, 0.88, 0.92, 0.96],
      },
      {
        label: "ARQUITECTURA MODULAR",
        badge: "DJANGO · VUE",
        val: "16 Mód. · 51 Vistas",
        burstVal: "16 Mód. · 51 Vistas",
        sub: "16 apps en Django y 51 componentes en Vue 3",
        hex: "#52C465",
        rgb: [82, 196, 101],
        curve: [0.35, 0.44, 0.5, 0.58, 0.62, 0.69, 0.74, 0.72, 0.81, 0.86, 0.9, 0.95],
      },
      {
        label: "CONEXIONES EXTERNAS",
        badge: "HARDWARE · APIS",
        val: "9 Integraciones",
        burstVal: "9 Integraciones",
        sub: "Impresora POS, Wompi, Envia.com, Bots, PDF y Mapas",
        hex: "#4BC0D9",
        rgb: [75, 192, 217],
        curve: [0.45, 0.5, 0.54, 0.6, 0.64, 0.7, 0.75, 0.78, 0.82, 0.86, 0.9, 0.94],
      },
      {
        label: "DISPONIBILIDAD OPERATIVA",
        badge: "LOCAL · NUBE",
        val: "99% Continuidad",
        burstVal: "99% Continuidad",
        sub: "Operación crítica asociada a IBM y modo offline",
        hex: "#8B5CF6",
        rgb: [139, 92, 246],
        curve: [0.84, 0.86, 0.88, 0.87, 0.9, 0.91, 0.92, 0.94, 0.93, 0.95, 0.96, 0.98],
      },
    ],
    layers: [
      { name: "Backend & Datos (Django / DRF / SQLite)", hex: "#4A8FE7", rgb: [74, 143, 231] },
      { name: "Frontend & UI (Vue 3 / TS / HTMX / Tailwind)", hex: "#4BC0D9", rgb: [75, 192, 217] },
      { name: "Integraciones Propias de cada Proyecto", hex: "#52C465", rgb: [82, 196, 101] },
    ],
    columns: [
      {
        tick: '01 · POS "Mantecados"',
        sub: "12,794 líneas · Django 6 + HTMX + ESC/POS",
        pill: "MANTECADOS · 12.8k líneas",
        full: 'Sistema POS & Gestión "Mantecados" (12,794 líneas)',
        pcts: [56, 30, 14],
        vals: [50, 27, 13],
        breakdown: [
          "Backend 56%: Django 6.0 + 8 Apps + SQLite + PIN Auth",
          "Frontend 30%: 31 Templates HTML + django-htmx",
          "Integraciones 14%: Impresión ESC/POS (win32print) + Telegram Bot + QR/Barras",
        ],
      },
      {
        tick: "02 · E-Commerce Celulares",
        sub: "21,914 líneas · DRF + Vue 3 + Wompi + Envia",
        pill: "E-COMMERCE · 21.9k líneas",
        full: "Plataforma E-Commerce de Celulares Reacondicionados (21,914 líneas)",
        pcts: [26, 54, 20],
        vals: [25, 53, 20],
        breakdown: [
          "Backend 26%: Django 5 + DRF + SimpleJWT (7 Apps)",
          "Frontend 54%: Vue 3.5 + Vite + 10 Stores Pinia (37 .vue)",
          "Integraciones 20%: Pagos Wompi + API Envia.com (4 Transp.) + Bots Telegram/WhatsApp",
        ],
      },
      {
        tick: "03 · The Brother's Gym ERP",
        sub: "9,386 líneas · Django + ApexCharts + ETL Excel",
        pill: "GYM ERP · 9.4k líneas",
        full: "The Brother's Gym — ERP de Membresías y Caja (9,386 líneas)",
        pcts: [40, 42, 18],
        vals: [34, 36, 16],
        breakdown: [
          "Backend 40%: Django + Middlewares de Sesión/Licencia + SQLite",
          "Frontend 42%: 18 Vistas HTML + Tailwind CSS + ApexCharts + Flatpickr",
          "Integraciones 18%: Comando ETL Excel (importar_excel) + jsPDF + Build Portable PS1",
        ],
      },
      {
        tick: "04 · Plataforma Web HASHI",
        sub: "2,031 líneas · Vue 3 + TypeScript + Leaflet",
        pill: "HASHI WEB · 2.0k líneas",
        full: "HASHI (まもる) — Plataforma Web & Localizador GPS (2,031 líneas)",
        pcts: [0, 74, 26],
        vals: [0, 54, 20],
        breakdown: [
          "Backend 0%: SPA 100% Frontend (sin servidor propio)",
          "Frontend 74%: Vue 3.5 + TypeScript 6 (vue-tsc) + Tailwind CSS v4 (14 .vue)",
          "Integraciones 26%: Mapas GPS Leaflet 1.9 + VueUse Motion + Smooth Scroll Lenis + Vercel",
        ],
      },
    ],
    stages: [
      { idx: "ETAPA 01 · INTERFAZ UI", name: "Vue 3 / TS / HTMX", meta: "Pinia · Tailwind · ApexCharts" },
      { idx: "ETAPA 02 · BACKEND", name: "Django 5 & 6 / DRF", meta: "SimpleJWT · Middlewares · ORM" },
      { idx: "ETAPA 03 · PERSISTENCIA", name: "SQLite / PostgreSQL", meta: "Transacciones seguras · Backups" },
      { idx: "ETAPA 04 · INTEGRACIONES", name: "Hardware & APIs Reales", meta: "ESC/POS · Wompi · Envia · Bots · Leaflet" },
    ],
  },
  data: {
    chartTitle: "Distribución Analítica por Dominio Real de Datos (4 Frentes Ejecutados)",
    pipelineTitle: "Flujo de Trabajo en Ingeniería de Datos (Extracción → Limpieza → Validación → Tableros)",
    flowBadge: "PROCESO ETL COMPLETO · 4 ETAPAS",
    idleHint:
      "Haz clic o pasa el cursor sobre cualquiera de los 4 frentes de datos para inspeccionar las herramientas reales aplicadas en cada uno.",
    kpis: [
      {
        label: "ORÍGENES DE DATOS",
        badge: "SQL · EXCEL",
        val: "12+ Fuentes",
        burstVal: "12+ Fuentes",
        sub: "Bases relacionales SQL, sistemas HRC y archivos Excel",
        hex: "#D9579F",
        rgb: [217, 87, 159],
        curve: [0.4, 0.46, 0.54, 0.6, 0.66, 0.72, 0.75, 0.8, 0.85, 0.88, 0.93, 0.96],
      },
      {
        label: "DEPURACIÓN CON PYTHON",
        badge: "PANDAS · ETL",
        val: "99.4% Limpieza",
        burstVal: "99.4% Limpieza",
        sub: "Cruce de tablas, normalización y cero duplicados",
        hex: "#4A8FE7",
        rgb: [74, 143, 231],
        curve: [0.62, 0.68, 0.72, 0.76, 0.8, 0.83, 0.86, 0.89, 0.91, 0.94, 0.96, 0.98],
      },
      {
        label: "TABLEROS GERENCIALES",
        badge: "BI · TABLEAU",
        val: "24+ Indicadores",
        burstVal: "24+ Indicadores",
        sub: "Ocupación, estancia, costos, ventas y tiempos",
        hex: "#E5B842",
        rgb: [229, 184, 66],
        curve: [0.32, 0.4, 0.48, 0.55, 0.61, 0.68, 0.74, 0.79, 0.84, 0.89, 0.92, 0.97],
      },
      {
        label: "AUDITORÍA NORMATIVA",
        badge: "XML · JSON",
        val: "100% Validado",
        burstVal: "100% Validado",
        sub: "Facturación electrónica DIAN, RIPS y esquemas",
        hex: "#52C465",
        rgb: [82, 196, 101],
        curve: [0.75, 0.78, 0.82, 0.85, 0.88, 0.9, 0.92, 0.94, 0.95, 0.97, 0.98, 1.0],
      },
    ],
    layers: [
      { name: "Extracción & Cruce SQL", hex: "#D9579F", rgb: [217, 87, 159] },
      { name: "Transformación Python ETL", hex: "#4A8FE7", rgb: [74, 143, 231] },
      { name: "Visualización BI & Reportería", hex: "#E5B842", rgb: [229, 184, 66] },
    ],
    columns: [
      {
        tick: "01 · Analítica Hospitalaria HRC",
        sub: "SQL + Pandas ETL + Power BI / Tableau",
        pill: "HRC · BI & SQL",
        full: "ESE Hospital Regional de Chiquinquirá (HRC)",
        pcts: [38, 32, 30],
        vals: [36, 30, 29],
        breakdown: [
          "SQL 38%: Cruce de historia clínica, facturación, laboratorio y farmacia",
          "Python ETL 32%: Limpieza masiva y deduplicación con Pandas",
          "BI 30%: Tableros Power BI y Tableau (estancia, ocupación, reingresos y costos)",
        ],
      },
      {
        tick: "02 · Interoperabilidad DIAN & RIPS",
        sub: "XML UBL 2.1 + JSON Normativo + Python",
        pill: "XML · JSON RIPS",
        full: "Validación Normativa Facturación DIAN & RIPS",
        pcts: [26, 52, 22],
        vals: [24, 48, 20],
        breakdown: [
          "SQL 26%: Auditoría contable y cruce de radicaciones",
          "Python ETL 52%: Diagnóstico y corrección automatizada de XML UBL 2.1 y JSON/RIPS",
          "BI 22%: Control de glosas, rechazos cero y trazabilidad normativa",
        ],
      },
      {
        tick: "03 · Banca y Estado (IBM)",
        sub: "AV Villas · Fiscalía · SNR · Backups SQL",
        pill: "IBM · 99% Cont.",
        full: "ORINTECH S.A.S. (Proyectos asociados a IBM)",
        pcts: [45, 35, 20],
        vals: [41, 32, 18],
        breakdown: [
          "SQL 45%: Consultas de integridad y migración segura de bases corporativas",
          "Python 35%: Scripts automatizados de backups y depuración",
          "BI 20%: Monitoreo de incidentes críticos y continuidad del 99%",
        ],
      },
      {
        tick: "04 · ETL en Sistemas ERP y POS",
        sub: "Excel -> SQL + Arqueos POS + Ventas",
        pill: "ETL · ERP & POS",
        full: "Ingeniería de Datos aplicada en Sistemas ERP, POS y E-Commerce",
        pcts: [34, 40, 26],
        vals: [30, 35, 23],
        breakdown: [
          "SQL 34%: Modelos transaccionales de caja, inventario, garantías y membresías",
          "Python ETL 40%: Migrador importar_excel.py (Gym.xlsx) y respaldos fechados",
          "BI 26%: Estadísticas con ApexCharts, exportación jsPDF y reportes financieros",
        ],
      },
    ],
    stages: [
      { idx: "ETAPA 01 · EXTRACCIÓN", name: "Ingeniería de Datos SQL", meta: "PostgreSQL · SQL Server · HRC" },
      { idx: "ETAPA 02 · PROCESAMIENTO", name: "Python ETL (Pandas)", meta: "Limpieza · Cruce · Deduplicación" },
      { idx: "ETAPA 03 · CALIDAD", name: "Validación Estructural", meta: "XML UBL 2.1 · JSON · Pydantic" },
      { idx: "ETAPA 04 · DECISIÓN", name: "Power BI & Tableau", meta: "Tableros Directivos · Auditoría" },
    ],
  },
};

function setupTelemetryDashboard() {
  const root = document.getElementById("telemetry-dashboard");
  const mainCanvas = document.getElementById("telemetry-main-canvas");
  const pipeCanvas = document.getElementById("telemetry-pipeline-canvas");
  const sparkCanvases = Array.from(document.querySelectorAll(".kpi-spark-canvas"));
  const modeBtns = Array.from(document.querySelectorAll("[data-telemetry-mode]"));
  const modeSlider = document.getElementById("telemetry-mode-slider");
  const burstBtn = document.getElementById("telemetry-burst-btn");
  const legendEl = document.getElementById("telemetry-layer-legend");
  const readoutEl = document.getElementById("telemetry-chart-readout");
  const axisEl = document.getElementById("telemetry-axis-labels");
  const stageGridEl = document.getElementById("telemetry-stage-grid");
  const chartTitleEl = document.getElementById("telemetry-chart-title");
  const pipeTitleEl = document.getElementById("telemetry-pipeline-title");
  const throughputEl = document.getElementById("telemetry-throughput-readout");

  if (!root || !mainCanvas || !pipeCanvas) return;
  const mainCtx = mainCanvas.getContext("2d");
  const pipeCtx = pipeCanvas.getContext("2d");
  if (!mainCtx || !pipeCtx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    mode: "dev",
    inView: true,
    rafScheduled: false,
    hoveredCol: -1,
    lockedCol: -1,
    burstTimer: 0,
    lastTime: performance.now(),
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    mainW: 800,
    mainH: 220,
    pipeW: 800,
    pipeH: 60,
    sparks: sparkCanvases.map((cv) => ({
      canvas: cv,
      ctx: cv.getContext("2d"),
      w: 220,
      h: 50,
      curCurve: TELEMETRY_MODES.dev.kpis[0].curve.slice(),
      targetCurve: TELEMETRY_MODES.dev.kpis[0].curve.slice(),
      rgb: TELEMETRY_MODES.dev.kpis[0].rgb,
    })),
    colBars: TELEMETRY_MODES.dev.columns.map((col) => ({
      cur: col.vals.slice(),
      target: col.vals.slice(),
      focusAlpha: 1,
      bounds: { x0: 0, x1: 0 },
    })),
    particles: [],
    packets: [],
  };

  // Inicializar paquetes continuos en el pipeline
  for (let i = 0; i < 14; i++) {
    state.packets.push({
      u: (i / 14) % 1,
      lane: i % 3,
      speed: 0.17 + (i % 4) * 0.032,
      layerIdx: i % 3,
      isBurst: false,
    });
  }

  function moveModeSlider(activeBtn) {
    if (!modeSlider || !activeBtn) return;
    modeSlider.style.width = `${activeBtn.offsetWidth}px`;
    modeSlider.style.height = `${activeBtn.offsetHeight}px`;
    modeSlider.style.transform = `translate(${activeBtn.offsetLeft - 4}px, ${activeBtn.offsetTop - 4}px)`;
  }

  function getActiveCol() {
    return state.hoveredCol !== -1 ? state.hoveredCol : state.lockedCol;
  }

  function scheduleTelemetryTick() {
    if (state.rafScheduled) return;
    state.rafScheduled = true;
    requestAnimationFrame(tickTelemetry);
  }

  function updateChartReadout() {
    if (!readoutEl) return;
    const cfg = TELEMETRY_MODES[state.mode];
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const activeCol = getActiveCol();
    const ticks = axisEl ? Array.from(axisEl.querySelectorAll(".telemetry-axis-tick")) : [];
    ticks.forEach((t, idx) => t.classList.toggle("active", idx === activeCol));

    if (activeCol !== -1 && cfg.columns[activeCol]) {
      const col = cfg.columns[activeCol];
      const chipsHtml = col.breakdown
        .map((line, lIdx) => {
          const swatchHex = rgbToCssHex(getThemeRgb(cfg.layers[lIdx].rgb, isLight));
          return `<span class="readout-layer-chip"><span class="telemetry-layer-swatch" style="background-color: ${swatchHex};"></span><span>${line}</span></span>`;
        })
        .join("");
      readoutEl.innerHTML = `
        <div class="readout-header">[${String(activeCol + 1).padStart(2, "0")} · ${col.full}]</div>
        <div class="readout-layers">${chipsHtml}</div>
      `;
    } else {
      readoutEl.innerHTML = `
        <div class="readout-header"><span class="status-dot"></span><span>Inspección Interactiva de Arquitectura Real</span></div>
        <div class="readout-layers"><span>${cfg.idleHint}</span></div>
      `;
    }
  }

  function syncTelemetryThemeColors() {
    const cfg = TELEMETRY_MODES[state.mode];
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    cfg.kpis.forEach((kpi, idx) => {
      const bdg = document.getElementById(`telemetry-kpi-badge-${idx}`);
      if (bdg) {
        const tRgb = getThemeRgb(kpi.rgb, isLight);
        bdg.style.color = rgbToCssHex(tRgb);
        bdg.style.backgroundColor = `rgba(${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}, ${isLight ? 0.15 : 0.12})`;
      }
    });

    if (legendEl) {
      legendEl.innerHTML = cfg.layers
        .map((l) => {
          const swatchHex = rgbToCssHex(getThemeRgb(l.rgb, isLight));
          return `
          <span class="telemetry-layer-item">
            <span class="telemetry-layer-swatch" style="background-color: ${swatchHex};"></span>
            <span>${l.name}</span>
          </span>
        `;
        })
        .join("");
    }
  }

  function syncDomForMode(spawnParticlesNow) {
    const cfg = TELEMETRY_MODES[state.mode];
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    if (chartTitleEl) chartTitleEl.textContent = cfg.chartTitle;
    if (pipeTitleEl) pipeTitleEl.textContent = cfg.pipelineTitle;
    if (throughputEl) throughputEl.textContent = cfg.flowBadge;

    // Actualizar 4 tarjetas KPI
    cfg.kpis.forEach((kpi, idx) => {
      const lbl = document.getElementById(`telemetry-kpi-label-${idx}`);
      const bdg = document.getElementById(`telemetry-kpi-badge-${idx}`);
      const val = document.getElementById(`telemetry-kpi-val-${idx}`);
      const sub = document.getElementById(`telemetry-kpi-sub-${idx}`);
      if (lbl) lbl.textContent = kpi.label;
      if (bdg) bdg.textContent = kpi.badge;
      if (val) val.textContent = state.burstTimer > 0 ? kpi.burstVal : kpi.val;
      if (sub) sub.textContent = kpi.sub;

      if (state.sparks[idx]) {
        state.sparks[idx].targetCurve = kpi.curve.slice();
        state.sparks[idx].rgb = kpi.rgb;
        if (prefersReduced) state.sparks[idx].curCurve = kpi.curve.slice();
      }
    });

    syncTelemetryThemeColors();

    // Actualizar tarjetas selectoras del eje X (4 proyectos / dominios)
    if (axisEl) {
      axisEl.innerHTML = cfg.columns
        .map(
          (c, i) => `
          <button type="button" class="telemetry-axis-tick" data-col-idx="${i}">
            <span class="telemetry-tick-title">${c.tick}</span>
            <span class="telemetry-tick-sub">${c.sub || ""}</span>
          </button>
        `
        )
        .join("");

      axisEl.querySelectorAll(".telemetry-axis-tick").forEach((btn) => {
        const idx = parseInt(btn.getAttribute("data-col-idx") || "0", 10);
        btn.addEventListener("mouseenter", () => {
          if (state.hoveredCol === idx) return;
          state.hoveredCol = idx;
          updateChartReadout();
          scheduleTelemetryTick();
        });
        btn.addEventListener("mouseleave", () => {
          if (state.hoveredCol === -1) return;
          state.hoveredCol = -1;
          updateChartReadout();
          scheduleTelemetryTick();
        });
        btn.addEventListener("click", () => {
          state.lockedCol = state.lockedCol === idx ? -1 : idx;
          updateChartReadout();
          scheduleTelemetryTick();
        });
      });
    }

    // Actualizar 4 etapas del pipeline
    if (stageGridEl) {
      stageGridEl.innerHTML = cfg.stages
        .map(
          (st, idx) => `
          <div class="pipeline-stage-card" data-stage-card="${idx}">
            <span class="pipeline-stage-idx">${st.idx}</span>
            <div class="pipeline-stage-name">${st.name}</div>
            <div class="pipeline-stage-meta">${st.meta}</div>
          </div>
        `
        )
        .join("");
    }

    // Actualizar metas de las 12 columnas y lanzar partículas al cambiar de modo
    cfg.columns.forEach((col, i) => {
      state.colBars[i].target = col.vals.slice();
      if (prefersReduced) {
        state.colBars[i].cur = col.vals.slice();
      } else if (spawnParticlesNow && state.colBars[i].bounds.x1 > state.colBars[i].bounds.x0) {
        const b = state.colBars[i].bounds;
        const topLayer = cfg.layers[i % cfg.layers.length];
        const partRgb = getThemeRgb(topLayer.rgb, isLight);
        for (let k = 0; k < 4; k++) {
          state.particles.push({
            x: b.x0 + Math.random() * (b.x1 - b.x0),
            y: 34 + Math.random() * 45,
            vx: (Math.random() - 0.5) * 18,
            vy: -(24 + Math.random() * 44),
            life: 0,
            maxLife: 0.45 + Math.random() * 0.4,
            rgb: partRgb,
          });
        }
      }
    });

    updateChartReadout();
  }

  function resizeAllCanvases() {
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    state.dpr = nextDpr;
    let changed = false;

    const mRect = mainCanvas.getBoundingClientRect();
    if (mRect.width) {
      state.mainW = mRect.width;
      state.mainH = 220;
      const nextMainW = Math.round(state.mainW * nextDpr);
      const nextMainH = Math.round(state.mainH * nextDpr);
      if (mainCanvas.width !== nextMainW || mainCanvas.height !== nextMainH) {
        mainCanvas.width = nextMainW;
        mainCanvas.height = nextMainH;
        changed = true;
      }
    }

    const pRect = pipeCanvas.getBoundingClientRect();
    if (pRect.width) {
      state.pipeW = pRect.width;
      state.pipeH = 60;
      const nextPipeW = Math.round(state.pipeW * nextDpr);
      const nextPipeH = Math.round(state.pipeH * nextDpr);
      if (pipeCanvas.width !== nextPipeW || pipeCanvas.height !== nextPipeH) {
        pipeCanvas.width = nextPipeW;
        pipeCanvas.height = nextPipeH;
        changed = true;
      }
    }

    state.sparks.forEach((sp) => {
      const sRect = sp.canvas.getBoundingClientRect();
      if (sRect.width) {
        sp.w = sRect.width;
        sp.h = 50;
        const nextSpW = Math.round(sp.w * nextDpr);
        const nextSpH = Math.round(sp.h * nextDpr);
        if (sp.canvas.width !== nextSpW || sp.canvas.height !== nextSpH) {
          sp.canvas.width = nextSpW;
          sp.canvas.height = nextSpH;
          changed = true;
        }
      }
    });

    return changed;
  }

  function roundPath(context, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    context.beginPath();
    context.moveTo(x + rad, y);
    context.lineTo(x + w - rad, y);
    context.quadraticCurveTo(x + w, y, x + w, y + rad);
    context.lineTo(x + w, y + h - rad);
    context.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    context.lineTo(x + rad, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - rad);
    context.lineTo(x, y + rad);
    context.quadraticCurveTo(x, y, x + rad, y);
    context.closePath();
  }

  function triggerBurst() {
    state.burstTimer = 2.3;
    const cfg = TELEMETRY_MODES[state.mode];
    cfg.kpis.forEach((kpi, idx) => {
      const val = document.getElementById(`telemetry-kpi-val-${idx}`);
      if (val) val.textContent = kpi.burstVal;
    });
    for (let i = 0; i < 22; i++) {
      state.packets.push({
        u: -Math.random() * 0.35,
        lane: i % 3,
        speed: 0.48 + Math.random() * 0.28,
        layerIdx: i % 3,
        isBurst: true,
      });
    }
  }

  function renderSparks(tSec, dt, isLight) {
    const trackBg = isLight ? "#F4F4F8" : "#0B0B0D";
    const unlitDot = isLight ? "#E5E5EE" : "#19191E";
    const borderCol = isLight ? "#CFCFD8" : "#252529";

    state.sparks.forEach((sp, sIdx) => {
      if (!sp.ctx) return;
      const ctx = sp.ctx;
      const W = sp.w;
      const H = sp.h;
      const baseRgb = getThemeRgb(sp.rgb, isLight);

      for (let i = 0; i < sp.curCurve.length; i++) {
        sp.curCurve[i] += (sp.targetCurve[i] - sp.curCurve[i]) * Math.min(1, dt * 9);
      }

      const cell = 3.2;
      const gap = 2.0;
      const pitch = cell + gap;
      const cols = Math.max(8, Math.floor((W - 10 + gap) / pitch));
      const rows = Math.max(5, Math.floor((H - 8 + gap) / pitch));
      const gx0 = (W - (cols * pitch - gap)) / 2;
      const gy0 = (H - (rows * pitch - gap)) / 2;

      ctx.save();
      ctx.scale(state.dpr, state.dpr);
      ctx.clearRect(0, 0, W, H);

      roundPath(ctx, 1, 1, W - 2, H - 2, 8);
      ctx.fillStyle = trackBg;
      ctx.fill();
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1;
      ctx.stroke();

      const runnerCol = prefersReduced
        ? -1
        : Math.floor(((tSec * (5.5 + sIdx * 0.7)) % 1) * cols);

      for (let c = 0; c < cols; c++) {
        const normX = (c / Math.max(1, cols - 1)) * (sp.curCurve.length - 1);
        const i0 = Math.floor(normX);
        const i1 = Math.min(sp.curCurve.length - 1, i0 + 1);
        const frac = normX - i0;
        let level = sp.curCurve[i0] * (1 - frac) + sp.curCurve[i1] * frac;
        if (state.burstTimer > 0 && !prefersReduced) {
          level = Math.min(1, level + 0.1 * Math.sin(tSec * 12 + c * 0.5));
        }
        const litRows = Math.max(1, Math.round(level * rows));

        for (let r = 0; r < rows; r++) {
          const rowFromBottom = rows - 1 - r;
          const cx = gx0 + c * pitch;
          const cy = gy0 + r * pitch;

          if (rowFromBottom >= litRows) {
            ctx.fillStyle = unlitDot;
            ctx.fillRect(cx, cy, cell, cell);
            continue;
          }

          const isCrest = rowFromBottom === litRows - 1;
          const isRunner = isCrest && Math.abs(c - runnerCol) <= 1;
          const wave = prefersReduced
            ? 0.85
            : 0.58 + 0.42 * Math.sin(c * 0.45 - tSec * 3.2 + r * 0.5 + sIdx);
          const alpha = isLight
            ? isCrest
              ? 1.0
              : Math.max(0.58, wave * 0.9)
            : isCrest
            ? 0.95
            : Math.max(0.28, wave * 0.72);
          const whiteMix = isRunner ? 0.78 : isCrest ? 0.18 : 0;

          const [pr, pg, pb] = mixHighlightRgb(baseRgb, whiteMix, isLight);

          ctx.fillStyle = `rgba(${pr}, ${pg}, ${pb}, ${alpha.toFixed(3)})`;
          ctx.fillRect(cx, cy, cell, cell);
        }
      }

      ctx.restore();
    });
  }

  function renderMainChart(tSec, dt, isLight) {
    const cfg = TELEMETRY_MODES[state.mode];
    const W = state.mainW;
    const H = state.mainH;
    const topPad = 20;
    const barH = H - topPad - 4;
    const barLeft = 2;
    const barW = Math.max(160, W - 4);
    const barR = 13;

    const cell = 3.6;
    const gap = 2.4;
    const pitch = cell + gap;
    const cols = Math.max(24, Math.floor((barW - 14 + gap) / pitch));
    const rows = Math.max(12, Math.floor((barH - 12 + gap) / pitch));
    const gx0 = barLeft + (barW - (cols * pitch - gap)) / 2;
    const gy0 = topPad + (barH - (rows * pitch - gap)) / 2;

    const activeCol = getActiveCol();
    const unfocusedColFloor = isLight ? 0.54 : 0.26;
    state.colBars.forEach((cb, i) => {
      for (let k = 0; k < 3; k++) {
        cb.cur[k] += (cb.target[k] - cb.cur[k]) * Math.min(1, dt * 8.5);
      }
      const targetA = activeCol === -1 ? 1 : activeCol === i ? 1 : unfocusedColFloor;
      cb.focusAlpha += (targetA - cb.focusAlpha) * Math.min(1, dt * 14);
    });

    mainCtx.save();
    mainCtx.scale(state.dpr, state.dpr);
    mainCtx.clearRect(0, 0, W, H);

    // Pista base redondeada
    mainCtx.save();
    roundPath(mainCtx, barLeft, topPad, barW, barH, barR);
    mainCtx.fillStyle = isLight ? "#F4F4F8" : "#0B0B0D";
    mainCtx.fill();
    mainCtx.clip();

    mainCtx.fillStyle = isLight ? "#E5E5EE" : "#19191E";
    for (let c = 0; c < cols; c++) {
      const cx = gx0 + c * pitch;
      for (let r = 0; r < rows; r++) {
        mainCtx.fillRect(cx, gy0 + r * pitch, cell, cell);
      }
    }

    const numGroups = cfg.columns.length;
    const gapCols = Math.max(2, Math.round(cols * 0.03));
    const usableCols = Math.max(numGroups * 4, cols - gapCols * (numGroups - 1) - 4);
    const innerCols = Math.max(4, Math.floor(usableCols / numGroups));
    const totalUsedCols = innerCols * numGroups + gapCols * (numGroups - 1);
    const extraOffset = Math.max(1, Math.floor((cols - totalUsedCols) / 2));

    for (let g = 0; g < numGroups; g++) {
      const cb = state.colBars[g];
      const colCfg = cfg.columns[g];
      const startC = extraOffset + g * (innerCols + gapCols);
      const endC = Math.min(cols - 1, startC + innerCols - 1);
      const x0 = gx0 + startC * pitch - 1;
      const x1 = gx0 + endC * pitch + cell + 1;
      cb.bounds = { x0, x1 };

      const boost = state.burstTimer > 0 && !prefersReduced
        ? 1 + 0.06 * Math.sin(tSec * 10 + g)
        : 1;
      const r0 = cb.cur[0] < 0.8 ? 0 : Math.max(1, Math.round(((cb.cur[0] * boost) / 106) * rows));
      const r1 = cb.cur[1] < 0.8 ? 0 : Math.max(1, Math.round(((cb.cur[1] * boost) / 106) * rows));
      const r2 = cb.cur[2] < 0.8 ? 0 : Math.max(1, Math.round(((cb.cur[2] * boost) / 106) * rows));
      const layerHeights = [r0, r1, r2];

      const isFocused = activeCol === g;
      const runnerRowA = prefersReduced
        ? -1
        : Math.floor(((tSec * (3.8 + g * 0.45) + g * 0.25) % 1) * rows);
      const runnerRowB = prefersReduced
        ? -1
        : Math.floor(((tSec * (2.9 + g * 0.35) + 0.52) % 1) * rows);

      let rowCursorFromBottom = 0;
      for (let l = 0; l < 3; l++) {
        const lh = layerHeights[l];
        if (lh <= 0) continue;
        const lStart = rowCursorFromBottom;
        const lEnd = Math.min(rows, lStart + lh);
        rowCursorFromBottom = lEnd;
        if (lEnd <= lStart) continue;

        const layer = cfg.layers[l];
        const baseRgb = getThemeRgb(layer.rgb, isLight);
        const [lr, lg, lb] = baseRgb;

        // Tinte de bloque apilado
        const yTop = gy0 + (rows - lEnd) * pitch - 0.8;
        const yBot = gy0 + (rows - lStart) * pitch - gap + 0.8;
        const tintAlpha = isLight ? (isFocused ? 0.2 : 0.12) : isFocused ? 0.16 : 0.07;
        mainCtx.fillStyle = `rgba(${lr}, ${lg}, ${lb}, ${(tintAlpha * cb.focusAlpha).toFixed(3)})`;
        mainCtx.fillRect(x0, yTop, x1 - x0, Math.max(2, yBot - yTop));

        const rColA = startC + Math.floor(innerCols * 0.28) + (l % 3);
        const rColB = startC + Math.floor(innerCols * 0.72) - (l % 3);

        for (let c = startC; c <= endC; c++) {
          const cx = gx0 + c * pitch;
          for (let rb = lStart; rb < lEnd; rb++) {
            const r = rows - 1 - rb;
            const hash = (((c + 5) * 73856093) ^ ((r + 13) * 19349663) ^ ((l + 2) * 83492791)) >>> 0;
            const rand = (hash % 1000) / 1000;
            const wave =
              (Math.sin(c * 0.34 - tSec * (2.2 + l * 0.45) + g) +
                Math.cos(r * 0.48 + tSec * 1.9 - l * 1.4) +
                2) /
              4;
            const flow = wave * 0.74 + rand * 0.26;

            const isEdge = rb === lStart || rb === lEnd - 1 || c === startC || c === endC;
            const isRunnerHit =
              (rb === runnerRowA && Math.abs(c - rColA) <= 1) ||
              (rb === runnerRowB && Math.abs(c - rColB) <= 1);
            const cutoff = isEdge ? 0.18 : isFocused ? 0.28 : isLight ? 0.44 : 0.51;

            if (flow < cutoff && !isRunnerHit) continue;

            const whiteMix = isRunnerHit ? 0.72 : isFocused && rb === lEnd - 1 ? 0.28 : 0;
            const rawIntensity = isEdge
              ? isLight
                ? 0.96
                : 0.88
              : isLight
              ? 0.64 + flow * 0.36
              : 0.35 + flow * 0.62;
            const alpha = Math.min(1, rawIntensity * cb.focusAlpha * (isFocused ? 1.2 : 1));

            const [pr, pg, pb] = mixHighlightRgb(baseRgb, whiteMix, isLight);

            mainCtx.fillStyle = `rgba(${pr}, ${pg}, ${pb}, ${alpha.toFixed(3)})`;
            mainCtx.fillRect(cx, gy0 + r * pitch, cell, cell);
          }
        }

        // Borde fino alrededor de cada sub-bloque apilado
        const borderBase = isLight ? (isFocused ? 1.0 : 0.84) : isFocused ? 0.96 : 0.62;
        mainCtx.strokeStyle = `rgba(${lr}, ${lg}, ${lb}, ${(borderBase * cb.focusAlpha).toFixed(3)})`;
        mainCtx.lineWidth = isFocused ? 1.5 : isLight ? 1.15 : 1;
        mainCtx.strokeRect(x0 + 0.5, yTop + 0.5, Math.max(2, x1 - x0 - 1), Math.max(2, yBot - yTop - 1));
      }

      // Etiqueta cápsula superior sobre cada torre (nombre de carpeta + líneas reales)
      if (colCfg && colCfg.pill && x1 - x0 >= 76) {
        mainCtx.font = '600 10px "SF Mono", "JetBrains Mono", monospace';
        const labelText = colCfg.pill;
        const tw = mainCtx.measureText(labelText).width;
        const pw = Math.min(x1 - x0 - 6, tw + 12);
        const ph = 18;
        const px = x0 + (x1 - x0 - pw) / 2;
        const towerTopY = gy0 + Math.max(0, rows - rowCursorFromBottom) * pitch;
        const py = Math.max(topPad + 5, towerTopY - ph - 5);

        mainCtx.fillStyle = isLight
          ? `rgba(255, 255, 255, ${(0.94 * Math.max(0.75, cb.focusAlpha)).toFixed(3)})`
          : `rgba(11, 11, 13, ${(0.88 * Math.max(0.65, cb.focusAlpha)).toFixed(3)})`;
        roundPath(mainCtx, px, py, pw, ph, 4);
        mainCtx.fill();

        mainCtx.strokeStyle = isLight
          ? `rgba(29, 29, 31, ${(0.28 * cb.focusAlpha).toFixed(3)})`
          : `rgba(245, 245, 247, ${(0.26 * cb.focusAlpha).toFixed(3)})`;
        mainCtx.lineWidth = 1;
        mainCtx.stroke();

        mainCtx.fillStyle = isLight
          ? `rgba(29, 29, 31, ${Math.max(0.72, cb.focusAlpha).toFixed(3)})`
          : isFocused
          ? "#FFFFFF"
          : `rgba(245, 245, 247, ${Math.max(0.65, cb.focusAlpha).toFixed(3)})`;
        mainCtx.textAlign = "center";
        mainCtx.textBaseline = "middle";
        mainCtx.fillText(labelText, x0 + (x1 - x0) / 2, py + ph / 2 + 0.5);
      }

      // Línea guía vertical (Crosshair) en la columna seleccionada
      if (isFocused) {
        const midX = (x0 + x1) / 2;
        mainCtx.strokeStyle = isLight ? "rgba(29, 29, 31, 0.42)" : "rgba(245, 245, 247, 0.35)";
        mainCtx.lineWidth = 1;
        mainCtx.setLineDash([3, 3]);
        mainCtx.beginPath();
        mainCtx.moveTo(midX, topPad + 2);
        mainCtx.lineTo(midX, topPad + barH - 2);
        mainCtx.stroke();
        mainCtx.setLineDash([]);
      }
    }

    mainCtx.restore();

    mainCtx.lineWidth = 1;
    mainCtx.strokeStyle = isLight ? "#CFCFD8" : "#252529";
    roundPath(mainCtx, barLeft + 0.5, topPad + 0.5, barW - 1, barH - 1, barR);
    mainCtx.stroke();

    // Partículas cuadradas ascendentes al alternar modo
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const a = Math.pow(1 - p.life / p.maxLife, 1.3);
      mainCtx.fillStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${a.toFixed(3)})`;
      mainCtx.fillRect(p.x, p.y, 3.4, 3.4);
    }

    mainCtx.restore();
  }

  function renderPipeline(dt, isLight) {
    const cfg = TELEMETRY_MODES[state.mode];
    const W = state.pipeW;
    const H = state.pipeH;
    const cell = 3.4;
    const gap = 2.2;
    const pitch = cell + gap;
    const cols = Math.max(20, Math.floor((W - 14 + gap) / pitch));
    const rows = Math.max(5, Math.floor((H - 12 + gap) / pitch));
    const gx0 = (W - (cols * pitch - gap)) / 2;
    const gy0 = (H - (rows * pitch - gap)) / 2;

    const laneRows = [1, Math.floor(rows / 2), Math.max(1, rows - 2)];
    const stageHits = [false, false, false, false];

    for (let i = state.packets.length - 1; i >= 0; i--) {
      const pkt = state.packets[i];
      if (!prefersReduced) {
        const mult = state.burstTimer > 0 ? 2.1 : 1;
        pkt.u += pkt.speed * mult * dt;
      }
      if (pkt.u > 1.06) {
        if (pkt.isBurst) {
          state.packets.splice(i, 1);
          continue;
        }
        pkt.u = -0.04;
      }
      if (pkt.u >= 0 && pkt.u <= 1) {
        const stIdx = Math.min(3, Math.floor(pkt.u * 4));
        if (pkt.isBurst || Math.abs((pkt.u * 4) % 1 - 0.5) < 0.16) {
          stageHits[stIdx] = true;
        }
      }
    }

    if (stageGridEl) {
      const cards = stageGridEl.querySelectorAll(".pipeline-stage-card");
      cards.forEach((c, idx) => {
        c.classList.toggle("is-pulsing", state.burstTimer > 0 && stageHits[idx]);
      });
    }

    pipeCtx.save();
    pipeCtx.scale(state.dpr, state.dpr);
    pipeCtx.clearRect(0, 0, W, H);

    roundPath(pipeCtx, 1, 1, W - 2, H - 2, 10);
    pipeCtx.fillStyle = isLight ? "#F4F4F8" : "#0B0B0D";
    pipeCtx.fill();
    pipeCtx.strokeStyle = isLight ? "#CFCFD8" : "#252529";
    pipeCtx.lineWidth = 1;
    pipeCtx.stroke();

    // Puntos base de la matriz
    pipeCtx.fillStyle = isLight ? "#E5E5EE" : "#19191E";
    for (let c = 0; c < cols; c++) {
      const cx = gx0 + c * pitch;
      for (let r = 0; r < rows; r++) {
        pipeCtx.fillRect(cx, gy0 + r * pitch, cell, cell);
      }
    }

    // Divisores de las 4 etapas (25%, 50%, 75%)
    [0.25, 0.5, 0.75].forEach((mark) => {
      const mx = Math.round(W * mark) + 0.5;
      pipeCtx.strokeStyle = isLight ? "#C2C2CE" : "#2A2A30";
      pipeCtx.beginPath();
      pipeCtx.moveTo(mx, 5);
      pipeCtx.lineTo(mx, H - 5);
      pipeCtx.stroke();
    });

    // Dibujar paquetes viajeros y su estela de 5 celdas con alto contraste
    const lightAlphas = [1.0, 0.9, 0.72, 0.48, 0.26];
    const darkAlphas = [1.0, 0.8, 0.5, 0.26, 0.12];
    state.packets.forEach((pkt) => {
      if (pkt.u < -0.02 || pkt.u > 1.02) return;
      const headC = Math.floor(pkt.u * (cols - 1));
      const r = laneRows[pkt.lane % laneRows.length];
      const layer = cfg.layers[pkt.layerIdx % cfg.layers.length];
      const baseRgb = getThemeRgb(layer.rgb, isLight);

      for (let tail = 0; tail < 5; tail++) {
        const c = headC - tail;
        if (c < 0 || c >= cols) continue;
        const alpha = isLight ? lightAlphas[tail] : darkAlphas[tail];
        const wMix = tail === 0 ? 0.72 : 0;
        const [pr, pg, pb] = mixHighlightRgb(baseRgb, wMix, isLight);
        pipeCtx.fillStyle = `rgba(${pr}, ${pg}, ${pb}, ${alpha})`;
        pipeCtx.fillRect(gx0 + c * pitch, gy0 + r * pitch, cell, cell);
      }
    });

    pipeCtx.restore();
  }

  function tickTelemetry(now) {
    state.rafScheduled = false;
    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;
    const tSec = prefersReduced ? 0 : now * 0.001;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    if (state.burstTimer > 0) {
      state.burstTimer = Math.max(0, state.burstTimer - dt);
      if (state.burstTimer === 0) {
        const cfg = TELEMETRY_MODES[state.mode];
        cfg.kpis.forEach((kpi, idx) => {
          const val = document.getElementById(`telemetry-kpi-val-${idx}`);
          if (val) val.textContent = kpi.val;
        });
      }
    }

    if (throughputEl) {
      const cfg = TELEMETRY_MODES[state.mode];
      throughputEl.textContent = cfg.flowBadge;
    }

    renderSparks(tSec, dt, isLight);
    renderMainChart(tSec, dt, isLight);
    renderPipeline(dt, isLight);

    const colTransitioning = state.colBars.some((cb, i) => {
      const activeCol = getActiveCol();
      const unfocusedFloor = isLight ? 0.54 : 0.26;
      const targetA = activeCol === -1 ? 1 : activeCol === i ? 1 : unfocusedFloor;
      return (
        Math.abs(cb.focusAlpha - targetA) > 0.015 ||
        cb.cur.some((v, k) => Math.abs(v - cb.target[k]) > 0.25)
      );
    });

    if (
      (!prefersReduced && state.inView) ||
      colTransitioning ||
      state.burstTimer > 0 ||
      state.particles.length > 0
    ) {
      scheduleTelemetryTick();
    }
  }

  // Interacción con el gráfico principal (Crosshair)
  mainCanvas.addEventListener("mousemove", (e) => {
    const rect = mainCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    let hit = -1;
    for (let i = 0; i < state.colBars.length; i++) {
      const b = state.colBars[i].bounds;
      if (mx >= b.x0 - 2 && mx <= b.x1 + 2) {
        hit = i;
        break;
      }
    }
    if (hit !== state.hoveredCol) {
      state.hoveredCol = hit;
      updateChartReadout();
      scheduleTelemetryTick();
    }
  });

  mainCanvas.addEventListener("mouseleave", () => {
    if (state.hoveredCol === -1) return;
    state.hoveredCol = -1;
    updateChartReadout();
    scheduleTelemetryTick();
  });

  mainCanvas.addEventListener("click", (e) => {
    const rect = mainCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    for (let i = 0; i < state.colBars.length; i++) {
      const b = state.colBars[i].bounds;
      if (mx >= b.x0 - 2 && mx <= b.x1 + 2) {
        state.lockedCol = state.lockedCol === i ? -1 : i;
        updateChartReadout();
        scheduleTelemetryTick();
        return;
      }
    }
    state.lockedCol = -1;
    updateChartReadout();
    scheduleTelemetryTick();
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.getAttribute("data-telemetry-mode") || "dev";
      if (nextMode === state.mode) return;
      state.mode = nextMode;
      state.lockedCol = -1;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      moveModeSlider(btn);
      syncDomForMode(true);
      scheduleTelemetryTick();
    });
  });

  if (burstBtn) {
    burstBtn.addEventListener("click", () => {
      triggerBurst();
      scheduleTelemetryTick();
    });
  }

  resizeAllCanvases();
  syncDomForMode(false);
  requestAnimationFrame(() => {
    moveModeSlider(document.querySelector("[data-telemetry-mode].active"));
  });

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      moveModeSlider(document.querySelector("[data-telemetry-mode].active"));
      if (resizeAllCanvases()) {
        state.lastTime = performance.now();
        scheduleTelemetryTick();
      }
    });
    ro.observe(mainCanvas);
  } else {
    window.addEventListener("resize", () => {
      moveModeSlider(document.querySelector("[data-telemetry-mode].active"));
      if (resizeAllCanvases()) {
        state.lastTime = performance.now();
        scheduleTelemetryTick();
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const prev = state.inView;
          state.inView = entry.isIntersecting;
          if (entry.isIntersecting && !prev) {
            state.lastTime = performance.now();
            scheduleTelemetryTick();
          }
        });
      },
      { threshold: 0.08 }
    );
    io.observe(root);
  }

  window.addEventListener("portfolio-theme-change", () => {
    syncTelemetryThemeColors();
    updateChartReadout();
    state.lastTime = performance.now();
    scheduleTelemetryTick();
  });

  scheduleTelemetryTick();
}

/* ==========================================================================
   GUARDIÁN DE CONTRATACIONES — GATO VOLUMÉTRICO EN LÍNEAS DE PÍXELES (50MS SPEC)
   ========================================================================== */

function setupRecruiterCat() {
  const card = document.getElementById("recruiter-cat-card");
  const canvas = document.getElementById("recruiter-cat-canvas");
  const moodDot = document.getElementById("cat-mood-dot");
  const moodBadge = document.getElementById("cat-mood-badge");
  const headlineEl = document.getElementById("cat-headline");
  const speechEl = document.getElementById("cat-speech");
  const happyBtn = document.getElementById("cat-happy-btn");
  const grumpyBtn = document.getElementById("cat-grumpy-btn");
  const hintEl = document.getElementById("cat-stage-hint");

  if (!card || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const GRUMPY_QUOTES = [
    {
      badge: "ALERTA FELINA · ERROR 403",
      title: "¡Oye! Prohibido irse sin escribirle a Johan.",
      speech:
        "Mira cómo frunció las cejas y sacó los guantes. Mentiras, no rasguña… pero un perfil Full Stack + Datos así vale al menos un mensaje.",
    },
    {
      badge: "MODO BRAVO ACTIVADO · NIVEL 2",
      title: "El gato de control de calidad exige reconsiderar.",
      speech:
        "4 sistemas reales, experiencia asociada a IBM y matrícula COPNIA vigente. Dale clic a Contactar y el michi baja la patica de inmediato.",
    },
    {
      badge: "ÚLTIMA ADVERTENCIA TIERNA",
      title: "¿Seguro que vas a dejar escapar a este candidato?",
      speech:
        "Un clic en WhatsApp o Correo devuelve la paz al sistema (y activa el saludo de aprobación felina).",
    },
  ];

  const state = {
    w: 420,
    h: 252,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    inView: true,
    rafScheduled: false,
    lastTime: performance.now(),
    timeAcc: 0,
    forcedMood: "auto", // "auto" | "happy" | "grumpy"
    forcedTimer: 0,
    grumpyIndex: 0,
    grumpyMix: 0,
    waveMix: 0,
    punchMix: 0,
    turnMix: 0,
    clientX: window.innerWidth * 0.35,
    clientY: window.innerHeight * 0.5,
    hasPointer: false,
    curGazeX: 0,
    curGazeY: 0,
  };

  function syncCatSize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return false;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextH = rect.height || 252;
    const nextW = Math.round(rect.width * nextDpr);
    const nextPxH = Math.round(nextH * nextDpr);
    state.w = rect.width;
    state.h = nextH;
    state.dpr = nextDpr;
    if (canvas.width !== nextW || canvas.height !== nextPxH) {
      canvas.width = nextW;
      canvas.height = nextPxH;
      return true;
    }
    return false;
  }

  function scheduleCatFrame() {
    if (state.rafScheduled) return;
    state.rafScheduled = true;
    requestAnimationFrame(renderCatFrame);
  }

  function setCatCopy(mode) {
    if (mode === "happy") {
      card.classList.remove("is-grumpy");
      if (moodDot) moodDot.style.backgroundColor = "";
      if (moodBadge) moodBadge.textContent = "MICHI FELIZ · CANDIDATO APROBADO";
      if (headlineEl) headlineEl.textContent = "¡Excelente decisión! El gato aprueba esta entrevista.";
      if (speechEl) {
        speechEl.textContent =
          "Disponibilidad inmediata para conversar por WhatsApp o correo electrónico sobre vacantes Full Stack, Ingeniería de Datos o proyectos a medida.";
      }
      if (hintEl) hintEl.textContent = "ESTADO: SALUDANDO FELIZ";
    } else if (mode === "grumpy") {
      const q = GRUMPY_QUOTES[state.grumpyIndex % GRUMPY_QUOTES.length];
      card.classList.add("is-grumpy");
      if (moodDot) moodDot.style.backgroundColor = "#E05252";
      if (moodBadge) moodBadge.textContent = q.badge;
      if (headlineEl) headlineEl.textContent = q.title;
      if (speechEl) speechEl.textContent = q.speech;
      if (hintEl) hintEl.textContent = "ESTADO: BRAVO (PERO TIERNO)";
    } else {
      card.classList.remove("is-grumpy");
      if (moodDot) moodDot.style.backgroundColor = "";
      if (moodBadge) moodBadge.textContent = "GUARDIÁN DE CONTRATACIONES · MODO VIGILANCIA";
      if (headlineEl) {
        headlineEl.textContent = "¿Ya llegaste hasta aquí y aún dudas en agendar entrevista?";
      }
      if (speechEl) {
        speechEl.textContent =
          "Aviso amistoso al reclutador: escribirle a Johan pone muy feliz al gato de control de calidad… cerrar la pestaña sin contactar hace que frunza las cejas.";
      }
      if (hintEl) hintEl.textContent = "CLIC EN EL MICHI PARA INTERACTUAR";
    }
  }

  function triggerHappy(durationSec) {
    state.forcedMood = "happy";
    state.forcedTimer = durationSec;
    setCatCopy("happy");
    scheduleCatFrame();
  }

  function triggerGrumpy(durationSec) {
    state.forcedMood = "grumpy";
    state.forcedTimer = durationSec;
    setCatCopy("grumpy");
    state.grumpyIndex++;
    scheduleCatFrame();
  }

  // Utilidad analítica: elipsoide 3D rotado proyectado en pantalla -> profundidad z y normal 3D
  function evalEllipsoid(px, py, cx, cy, cz, rx, ry, rz, rotZ) {
    const dx = px - cx;
    const dy = py - cy;
    let ux = dx;
    let uy = dy;
    if (rotZ !== 0) {
      const c = Math.cos(-rotZ);
      const s = Math.sin(-rotZ);
      ux = dx * c - dy * s;
      uy = dx * s + dy * c;
    }
    const qx = ux / rx;
    const qy = uy / ry;
    const d2 = qx * qx + qy * qy;
    if (d2 >= 1) return null;
    const qz = Math.sqrt(1 - d2);
    const z = cz + qz * rz;
    // Normal en espacio rotado -> rotar de vuelta a pantalla
    let nx = qx;
    let ny = qy;
    if (rotZ !== 0) {
      const c = Math.cos(rotZ);
      const s = Math.sin(rotZ);
      const rnx = nx * c - ny * s;
      const rny = nx * s + ny * c;
      nx = rnx;
      ny = rny;
    }
    const nz = qz;
    const invLen = 1 / Math.max(1e-4, Math.sqrt(nx * nx + ny * ny + nz * nz));
    return { z, nx: nx * invLen, ny: ny * invLen, nz: nz * invLen };
  }

  // Cápsula 2.5D redondeada (brazos, piernas y cola afelpada)
  function evalCapsule(px, py, ax, ay, bx, by, cz, rad) {
    const pax = px - ax;
    const pay = py - ay;
    const bax = bx - ax;
    const bay = by - ay;
    const denom = Math.max(1e-4, bax * bax + bay * bay);
    const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / denom));
    const dx = pax - bax * h;
    const dy = pay - bay * h;
    const d2 = (dx * dx + dy * dy) / (rad * rad);
    if (d2 >= 1) return null;
    const qz = Math.sqrt(1 - d2);
    const nx = dx / rad;
    const ny = dy / rad;
    const nz = qz;
    return { z: cz + qz * rad, nx, ny, nz };
  }

  // Oreja triangular redondeada 3D
  function evalEar(px, py, bx, by, tx, ty, baseHalfW, cz) {
    const vx = tx - bx;
    const vy = ty - by;
    const len2 = Math.max(1, vx * vx + vy * vy);
    const wx = px - bx;
    const wy = py - by;
    const t = (wx * vx + wy * vy) / len2;
    if (t < -0.1 || t > 1.02) return null;
    const clampedT = Math.max(0, Math.min(1, t));
    const perpX = -vy / Math.sqrt(len2);
    const perpY = vx / Math.sqrt(len2);
    const distPerp = wx * perpX + wy * perpY;
    const halfW = baseHalfW * (1 - clampedT * 0.84);
    if (Math.abs(distPerp) >= halfW) return null;
    const qx = distPerp / Math.max(1, halfW);
    const qz = Math.sqrt(Math.max(0, 1 - qx * qx));
    const isInner = clampedT > 0.14 && clampedT < 0.78 && Math.abs(qx) < 0.52;
    return {
      z: cz + qz * 14,
      nx: perpX * qx * 0.85,
      ny: -0.25,
      nz: qz,
      isInner,
    };
  }

  function renderCatFrame(now) {
    state.rafScheduled = false;
    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;
    if (!prefersReduced) {
      state.timeAcc += dt;
    }

    if (state.forcedMood !== "auto") {
      state.forcedTimer -= dt;
      if (state.forcedTimer <= 0) {
        state.forcedMood = "auto";
        setCatCopy("auto");
      }
    }

    // Coreografía cíclica de 8.4s calcada de las fases del video de referencia:
    // 0.0-1.3s: Idle alerta + parpadeo (> <)
    // 1.3-2.9s: Saludo tierno levantando la patica (wave)
    // 2.9-4.5s: Giro lateral con colita en S y mirada seria
    // 4.5-6.2s: Marcha y zarpazo tierno (boop/punch)
    // 6.2-8.4s: Trote suave alegre y retorno a reposo
    const cycle = state.timeAcc % 8.4;
    let targetGrumpy = 0;
    let targetWave = 0;
    let targetPunch = 0;
    let targetTurn = 0;

    if (state.forcedMood === "happy") {
      targetWave = 1;
      targetTurn = -0.18;
      targetGrumpy = 0;
      targetPunch = 0;
    } else if (state.forcedMood === "grumpy") {
      targetGrumpy = 1;
      targetPunch = 1;
      targetWave = 0;
      targetTurn = 0.12;
    } else if (!prefersReduced) {
      if (cycle >= 0.7 && cycle < 1.3) {
        targetGrumpy = 0.55;
      } else if (cycle >= 1.3 && cycle < 3.0) {
        targetWave = 1;
      } else if (cycle >= 3.0 && cycle < 4.6) {
        targetTurn = 0.85;
        targetGrumpy = 0.65;
      } else if (cycle >= 4.6 && cycle < 6.2) {
        targetGrumpy = 0.9;
        targetPunch = 0.9;
      } else if (cycle >= 6.2) {
        targetTurn = -0.35;
      }
    }

    const lerpRate = Math.min(1, dt * 8.5);
    state.grumpyMix += (targetGrumpy - state.grumpyMix) * lerpRate;
    state.waveMix += (targetWave - state.waveMix) * lerpRate;
    state.punchMix += (targetPunch - state.punchMix) * lerpRate;
    state.turnMix += (targetTurn - state.turnMix) * lerpRate;

    const W = state.w;
    const H = state.h;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const t = state.timeAcc;

    // Escala y anclaje tipo peluche chibi (cabeza grande sin cuello, idéntico al video)
    const scale = Math.min(W / 265, H / 196);
    const floorY = H * 0.89;
    const walkFreq = state.punchMix > 0.3 ? 11.5 : 6.4;
    const marchAmp = prefersReduced ? 0 : (0.35 + 0.65 * Math.max(state.waveMix, state.punchMix, Math.abs(state.turnMix)));
    const bobY = prefersReduced ? 0 : Math.abs(Math.sin(t * walkFreq)) * -3.8 * scale * marchAmp;

    // Seguimiento continuo global del cursor en toda la ventana (paralaje 3D de cabeza, hocico, orejas y pupilas)
    let targetGazeX = state.turnMix * 0.35;
    let targetGazeY = 0;
    if (state.hasPointer) {
      const rect = canvas.getBoundingClientRect();
      const catEyeScreenX = rect.left + W * 0.48;
      const catEyeScreenY = rect.top + (floorY - 100 * scale);
      const dxScreen = state.clientX - catEyeScreenX;
      const dyScreen = state.clientY - catEyeScreenY;
      targetGazeX = Math.tanh(dxScreen / 250);
      targetGazeY = Math.tanh(dyScreen / 190);
    }

    const gazeLerp = prefersReduced ? 1 : Math.min(1, dt * 13);
    state.curGazeX += (targetGazeX - state.curGazeX) * gazeLerp;
    state.curGazeY += (targetGazeY - state.curGazeY) * gazeLerp;

    const gx = state.curGazeX;
    const gy = state.curGazeY;

    const baseX = W * 0.48 + (prefersReduced ? 0 : Math.sin(t * 2.1) * 1.8 * scale);
    const bodyCx = baseX + gx * 3.5 * scale;
    const bodyCy = floorY - 48 * scale + bobY;
    const headTilt =
      gx * 0.075 +
      state.waveMix * -0.05 +
      state.grumpyMix * 0.035 * Math.sin(t * 14) +
      (prefersReduced ? 0 : Math.sin(t * 2.4) * 0.018);
    const headCx = baseX + gx * 10.5 * scale;
    const headCy = floorY - 104 * scale + bobY * 1.08 + gy * 6.5 * scale;

    const headRx = 57 * scale;
    const headRy = 46 * scale;
    const headRz = 52 * scale;

    // Parpadeo periódico (> <) calcado de los fotogramas 0005-0006
    const blinkCycle = (t + 2.9) % 3.4;
    const isBlinking = !prefersReduced && blinkCycle < 0.16 && state.grumpyMix < 0.7;

    // Piernas cortas regordetas caminando / marchando
    const stepL = prefersReduced ? 0 : Math.max(0, Math.sin(t * walkFreq)) * 6.5 * scale * marchAmp;
    const stepR = prefersReduced ? 0 : Math.max(0, -Math.sin(t * walkFreq)) * 6.5 * scale * marchAmp;
    const legLX = bodyCx - 17.5 * scale;
    const legRX = bodyCx + 17.5 * scale;
    const hipY = floorY - 28 * scale + bobY;
    const footLY = floorY - stepL;
    const footRY = floorY - stepR;

    // Brazos expresivos con pesos normalizados (suma exacta = 1.0)
    const shLX = bodyCx - 31 * scale;
    const shLY = bodyCy - 8 * scale;
    const shRX = bodyCx + 31 * scale;
    const shRY = bodyCy - 8 * scale;

    const wMix = Math.min(1, Math.max(0, state.waveMix));
    const pMix = Math.min(1 - wMix, Math.max(0, state.punchMix));
    const iMix = Math.max(0, 1 - wMix - pMix);

    // Brazo izquierdo (en pantalla): se abre en saludo o da pequeños jabs alternados en modo bravo
    const punchOscL = (0.5 + 0.5 * Math.max(0, -Math.sin(t * 15))) * pMix;
    const idleLX = shLX - 13 * scale;
    const idleLY = shLY + 22 * scale;
    const waveLX = shLX - 24 * scale;
    const waveLY = shLY + 13 * scale;
    const punchLX = shLX - (18 - 10 * punchOscL) * scale;
    const punchLY = shLY + (4 - 8 * punchOscL) * scale;
    const handLX = idleLX * iMix + waveLX * wMix + punchLX * pMix;
    const handLY = idleLY * iMix + waveLY * wMix + punchLY * pMix;

    // Brazo derecho (en pantalla): despejado hacia afuera al saludar (frame 0032) y jab corto al frente (frame 0088)
    const waveAngle = -0.52 + Math.sin(t * 11.5) * 0.28;
    const waveHandX = shRX + Math.cos(waveAngle) * 38 * scale;
    const waveHandY = shRY + Math.sin(waveAngle) * 38 * scale;

    const punchOscR = (0.55 + 0.45 * Math.sin(t * 15)) * pMix;
    const idleHandRX = shRX + 13 * scale;
    const idleHandRY = shRY + 22 * scale;
    const punchHandRX = shRX + (18 + 9 * punchOscR) * scale;
    const punchHandRY = shRY - (4 + 8 * punchOscR) * scale;

    const handRX = idleHandRX * iMix + waveHandX * wMix + punchHandRX * pMix;
    const handRY = idleHandRY * iMix + waveHandY * wMix + punchHandRY * pMix;

    const pawRRadius = (10.5 + 2.8 * punchOscR + 1.2 * wMix) * scale;
    const pawLRadius = (10.0 + 2.2 * punchOscL) * scale;

    // Cola afelpada en curva S (visible a la derecha, frames 0055 / 0135)
    const tailWag = prefersReduced ? 2 * scale : Math.sin(t * 5.6) * 8 * scale;
    const tailBaseX = bodyCx + 25 * scale;
    const tailBaseY = bodyCy + 14 * scale;
    const tailMidX = tailBaseX + (26 + Math.abs(state.turnMix) * 8) * scale;
    const tailMidY = tailBaseY - 12 * scale + tailWag * 0.35;
    const tailTipX = tailMidX - 3 * scale + tailWag * 0.85;
    const tailTipY = tailMidY - 26 * scale;

    // Orejas triangulares redondeadas (paralaje inverso trasero 3D al girar la cabeza hacia el cursor)
    const earParallaxX = -gx * 4.2 * scale;
    const earParallaxY = -gy * 2.5 * scale;
    const earDroop = state.grumpyMix * 5.5 * scale;
    const earWiggle = prefersReduced ? 0 : Math.sin(t * 4.8) * 2.0 * scale * (1 - state.grumpyMix * 0.5);
    const earLBaseX = headCx - 33 * scale + earParallaxX;
    const earLBaseY = headCy - 28 * scale + earParallaxY;
    const earLTipX = headCx - (45 + state.grumpyMix * 5) * scale + earParallaxX * 1.25;
    const earLTipY = headCy - 60 * scale + earDroop + earWiggle + earParallaxY;

    const earRBaseX = headCx + 33 * scale + earParallaxX;
    const earRBaseY = headCy - 28 * scale + earParallaxY;
    const earRTipX = headCx + (45 + state.grumpyMix * 5) * scale + earParallaxX * 1.25;
    const earRTipY = headCy - 60 * scale + earDroop - earWiggle + earParallaxY;

    // Luz direccional arriba-izquierda idéntica al video (borde izquierdo blanco, medio-tono en líneas finas)
    const lx = -0.68;
    const ly = -0.42;
    const lz = 0.60;

    ctx.save();
    ctx.scale(state.dpr, state.dpr);
    ctx.clearRect(0, 0, W, H);

    // Fondo sólido del escenario
    ctx.fillStyle = isLight ? "#F5F5F2" : "#0B0B0D";
    ctx.fillRect(0, 0, W, H);

    const rowPitch = 4.2;
    const colStep = 2.4;
    const inkColor = isLight ? "#151518" : "#F2F2F7";
    const darkFeatureCutout = "#0B0B0D";

    // 1. Líneas atmosféricas superiores derechas y sombra proyectada en el piso (como en el video)
    ctx.fillStyle = isLight ? "rgba(21, 21, 24, 0.24)" : "rgba(242, 242, 247, 0.09)";
    for (let y = 10; y < floorY + 22 * scale; y += rowPitch) {
      if (y >= floorY - 3 * scale && y <= floorY + 18 * scale) {
        const dyFloor = (y - floorY) / (18 * scale);
        const shStart = legLX + dyFloor * 12 * scale;
        const shEnd = Math.min(W - 6, bodyCx + (102 - Math.abs(dyFloor - 0.35) * 56) * scale);
        if (shEnd > shStart) {
          ctx.fillRect(Math.round(shStart / colStep) * colStep, y, shEnd - shStart, isLight ? 1.15 : 0.9);
        }
      } else if (y < headCy + 18 * scale) {
        const normY = y / (headCy + 18 * scale);
        const skyStart = headCx + (54 + normY * 34 + Math.sin(y * 0.22) * 7) * scale;
        if (skyStart < W - 10) {
          ctx.fillRect(Math.round(skyStart / colStep) * colStep, y, W - skyStart - 6, 0.85);
        }
      }
    }

    // 2. Rasterizador volumétrico por líneas horizontales (Scanline Halftone 3D)
    const minScanX = Math.max(4, Math.floor((baseX - 106 * scale) / colStep) * colStep);
    const maxScanX = Math.min(W - 4, Math.ceil((baseX + 108 * scale) / colStep) * colStep);
    const minScanY = Math.max(4, Math.floor((headCy - 72 * scale) / rowPitch) * rowPitch);
    const maxScanY = Math.min(H - 4, Math.ceil((floorY + 8 * scale) / rowPitch) * rowPitch);

    // Posiciones faciales con paralaje frontal 3D (ojos, brillo de pupila y hocico persiguen siempre al cursor)
    const faceShiftX = gx * 12.5 * scale;
    const faceShiftY = gy * 7.8 * scale;
    const eyeCenterLX = headCx + faceShiftX - 20.5 * scale;
    const eyeCenterRX = headCx + faceShiftX + 20.5 * scale;
    const eyeCenterY = headCy + 4 * scale + faceShiftY;
    const eyeR = 8.0 * scale;
    const glintOffsetX = (gx * 3.8 - 0.4) * scale;
    const glintOffsetY = (gy * 3.4 - 0.5) * scale;
    const noseX = headCx + gx * 14.5 * scale;
    const noseY = headCy + 12.8 * scale + gy * 8.6 * scale;

    for (let y = minScanY; y <= maxScanY; y += rowPitch) {
      for (let x = minScanX; x <= maxScanX; x += colStep) {
        let best = null;
        let part = "";

        const hHit = evalEllipsoid(x, y, headCx, headCy, 12, headRx, headRy, headRz, headTilt);
        if (hHit) {
          best = hHit;
          part = "head";
        }
        // Cachetes redonditos bajos (silueta mochi del video)
        const chL = evalEllipsoid(
          x,
          y,
          headCx - 31 * scale,
          headCy + 13 * scale,
          14,
          27 * scale,
          20 * scale,
          30 * scale,
          headTilt
        );
        if (chL && (!best || chL.z > best.z)) {
          best = chL;
          part = "head";
        }
        const chR = evalEllipsoid(
          x,
          y,
          headCx + 31 * scale,
          headCy + 13 * scale,
          14,
          27 * scale,
          20 * scale,
          30 * scale,
          headTilt
        );
        if (chR && (!best || chR.z > best.z)) {
          best = chR;
          part = "head";
        }

        // Orejas
        const eL = evalEar(x, y, earLBaseX, earLBaseY, earLTipX, earLTipY, 19 * scale, 4);
        if (eL && (!best || eL.z > best.z)) {
          best = eL;
          part = eL.isInner ? "innerEar" : "ear";
        }
        const eR = evalEar(x, y, earRBaseX, earRBaseY, earRTipX, earRTipY, 19 * scale, 4);
        if (eR && (!best || eR.z > best.z)) {
          best = eR;
          part = eR.isInner ? "innerEar" : "ear";
        }

        // Torso regordete unido suavemente a la cabeza
        const torso = evalEllipsoid(
          x,
          y,
          bodyCx,
          bodyCy,
          4,
          40 * scale,
          42 * scale,
          38 * scale,
          0
        );
        if (torso && (!best || torso.z > best.z)) {
          best = torso;
          part = "body";
        }

        // Piernas
        const lLeg = evalCapsule(x, y, legLX, hipY, legLX, footLY, 6, 11.5 * scale);
        if (lLeg && (!best || lLeg.z > best.z)) {
          best = lLeg;
          part = "leg";
        }
        const rLeg = evalCapsule(x, y, legRX, hipY, legRX, footRY, 6, 11.5 * scale);
        if (rLeg && (!best || rLeg.z > best.z)) {
          best = rLeg;
          part = "leg";
        }

        // Brazos y paticas delanteras
        const lArm = evalCapsule(x, y, shLX, shLY, handLX, handLY, 16 + punchOscL * 14, pawLRadius);
        if (lArm && (!best || lArm.z > best.z)) {
          best = lArm;
          part = "pawL";
        }
        const rArm = evalCapsule(
          x,
          y,
          shRX,
          shRY,
          handRX,
          handRY,
          17 + wMix * 12 + punchOscR * 18,
          pawRRadius
        );
        if (rArm && (!best || rArm.z > best.z)) {
          best = rArm;
          part = "pawR";
        }

        // Cola en S detrás del cuerpo
        const tail1 = evalCapsule(x, y, tailBaseX, tailBaseY, tailMidX, tailMidY, -8, 8.8 * scale);
        if (tail1 && (!best || tail1.z > best.z)) {
          best = tail1;
          part = "tail";
        }
        const tail2 = evalCapsule(x, y, tailMidX, tailMidY, tailTipX, tailTipY, -8, 8.0 * scale);
        if (tail2 && (!best || tail2.z > best.z)) {
          best = tail2;
          part = "tail";
        }

        if (!best) continue;

        // Rasgos faciales de alto contraste: ojos grandes, cejas (\ /), nariz T y huellitas
        let isDarkFeature = part === "innerEar";
        let isEyeHalo = false;
        let isEyeGlint = false;

        if (part === "head") {
          // Cejas bravas (\ /) nítidas sobre los ojos cuando grumpyMix > 0.15
          if (state.grumpyMix > 0.15) {
            const browDrop = state.grumpyMix * 4.2 * scale;
            const dBLx = x - eyeCenterLX;
            const browLY = (eyeCenterY - 10.5 * scale + browDrop) + dBLx * 0.46;
            if (Math.abs(dBLx) <= 11 * scale && Math.abs(y - browLY) <= 2.6 * scale) {
              isDarkFeature = true;
            }
            const dBRx = x - eyeCenterRX;
            const browRY = (eyeCenterY - 10.5 * scale + browDrop) - dBRx * 0.46;
            if (Math.abs(dBRx) <= 11 * scale && Math.abs(y - browRY) <= 2.6 * scale) {
              isDarkFeature = true;
            }
          }

          if (isBlinking) {
            if (
              (Math.abs(x - eyeCenterLX) <= 8 * scale && Math.abs(y - eyeCenterY) <= 2.2 * scale) ||
              (Math.abs(x - eyeCenterRX) <= 8 * scale && Math.abs(y - eyeCenterY) <= 2.2 * scale)
            ) {
              isDarkFeature = true;
            }
          } else {
            const dEL = Math.hypot(x - eyeCenterLX, y - eyeCenterY);
            const dER = Math.hypot(x - eyeCenterRX, y - eyeCenterY);
            if (dEL <= eyeR) {
              isDarkFeature = true;
              const dGlintL = Math.hypot(x - (eyeCenterLX + glintOffsetX), y - (eyeCenterY + glintOffsetY));
              if (dGlintL <= 2.7 * scale) {
                isEyeGlint = true;
              }
            } else if (dER <= eyeR) {
              isDarkFeature = true;
              const dGlintR = Math.hypot(x - (eyeCenterRX + glintOffsetX), y - (eyeCenterY + glintOffsetY));
              if (dGlintR <= 2.7 * scale) {
                isEyeGlint = true;
              }
            } else if (dEL <= eyeR + 2.4 * scale || dER <= eyeR + 2.4 * scale) {
              isEyeHalo = true;
            }
          }

          // Nariz y boquita en T invertida
          const dnx = Math.abs(x - noseX);
          const dny = y - noseY;
          if (dnx <= 4.4 * scale && Math.abs(dny) <= 2.3 * scale) {
            isDarkFeature = true;
          } else if (dnx <= 1.7 * scale && dny >= 1.5 * scale && dny <= 6.8 * scale) {
            isDarkFeature = true;
          } else if (
            dnx >= 1.6 * scale &&
            dnx <= 6.6 * scale &&
            Math.abs(dny - (6.4 + (wMix > 0.4 ? -0.24 * (dnx / scale) : 0.22 * (dnx / scale))) * scale) <= 2.0 * scale
          ) {
            isDarkFeature = true;
          }

          // Rubor suave de mejillas (líneas media-tinta debajo de los ojos)
          const blushL = Math.hypot((x - (eyeCenterLX - 8 * scale)) / 1.4, y - (eyeCenterY + 10 * scale));
          const blushR = Math.hypot((x - (eyeCenterRX + 8 * scale)) / 1.4, y - (eyeCenterY + 10 * scale));
          if ((blushL < 6.5 * scale || blushR < 6.5 * scale) && wMix > 0.25) {
            ctx.fillStyle = isLight ? "rgba(217, 87, 159, 0.45)" : "rgba(217, 87, 159, 0.55)";
            ctx.fillRect(x, y + 0.5, colStep + 0.2, 2.1);
            continue;
          }
        }

        // Huellitas oscuras cuando levanta la patica para saludar o lanzar zarpazo
        if (part === "pawR" && (wMix > 0.2 || punchOscR > 0.2)) {
          const dp = Math.hypot(x - handRX, y - handRY);
          if (dp <= pawRRadius * 0.36) isDarkFeature = true;
          for (let b = -1; b <= 1; b++) {
            const bx = handRX + b * pawRRadius * 0.34;
            const by = handRY - pawRRadius * 0.44;
            if (Math.hypot(x - bx, y - by) <= pawRRadius * 0.2) isDarkFeature = true;
          }
        }
        if (part === "pawL" && punchOscL > 0.2) {
          const dp = Math.hypot(x - handLX, y - handLY);
          if (dp <= pawLRadius * 0.36) isDarkFeature = true;
        }

        // Iluminación volumétrica con líneas finas de pelaje (<50% del pitch) para que ojos/cejas destaquen al 100%
        const ndotl = Math.max(0, Math.min(1, best.nx * lx + best.ny * ly + best.nz * lz));

        if (isLight) {
          if (isEyeGlint) continue;
          if (isDarkFeature) {
            ctx.fillStyle = inkColor;
            ctx.fillRect(x, y - 0.3, colStep + 0.35, rowPitch - 0.3);
            continue;
          }
          if (isEyeHalo) continue; // Respiro limpio alrededor de los ojos oscuros
          const darkness = 1 - ndotl * 0.88;
          if (darkness < 0.16) continue; // Borde izquierdo iluminado en blanco puro
          const barH = Math.min(2.05, Math.max(0.75, darkness * 2.05));
          ctx.fillStyle = inkColor;
          ctx.fillRect(x, y + (rowPitch - barH) * 0.5, colStep + 0.2, barH);
        } else {
          if (isEyeGlint) {
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(x, y, colStep + 0.5, rowPitch - 0.9);
            continue;
          }
          if (isDarkFeature) {
            ctx.fillStyle = darkFeatureCutout;
            ctx.fillRect(x, y - 0.3, colStep + 0.35, rowPitch - 0.2);
            continue;
          }
          const brightness = isEyeHalo ? 0.95 : 0.32 + ndotl * 0.68;
          const barH = Math.min(2.25, Math.max(0.95, brightness * 2.2));
          const alpha = (0.48 + brightness * 0.52).toFixed(3);
          ctx.fillStyle = `rgba(242, 242, 247, ${alpha})`;
          ctx.fillRect(x, y + (rowPitch - barH) * 0.5, colStep + 0.2, barH);
        }
      }
    }

    ctx.restore();

    if (!prefersReduced && state.inView) {
      scheduleCatFrame();
    }
  }

  // Interacciones con botones y tarjetas de contacto
  if (happyBtn) {
    happyBtn.addEventListener("mouseenter", () => triggerHappy(4.5));
    happyBtn.addEventListener("focus", () => triggerHappy(4.5));
  }

  document.querySelectorAll("#contacto .contact-card").forEach((cCard) => {
    cCard.addEventListener("mouseenter", () => triggerHappy(3.2));
  });

  if (grumpyBtn) {
    grumpyBtn.addEventListener("mouseenter", () => triggerGrumpy(5.5));
    grumpyBtn.addEventListener("click", () => triggerGrumpy(6.5));
  }

  // Seguimiento continuo del cursor en TODA la ventana en tiempo real
  window.addEventListener(
    "mousemove",
    (e) => {
      state.clientX = e.clientX;
      state.clientY = e.clientY;
      state.hasPointer = true;
      if (state.inView) {
        scheduleCatFrame();
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      if (state.hasPointer && state.inView) {
        scheduleCatFrame();
      }
    },
    { passive: true }
  );

  canvas.addEventListener("click", () => {
    if (state.forcedMood === "grumpy") {
      triggerHappy(4.5);
    } else {
      triggerGrumpy(5.5);
    }
  });

  syncCatSize();
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      if (syncCatSize()) {
        state.lastTime = performance.now();
        scheduleCatFrame();
      }
    });
    ro.observe(canvas);
  } else {
    window.addEventListener("resize", () => {
      if (syncCatSize()) {
        state.lastTime = performance.now();
        scheduleCatFrame();
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const prev = state.inView;
          state.inView = entry.isIntersecting;
          if (entry.isIntersecting && !prev) {
            state.lastTime = performance.now();
            scheduleCatFrame();
          }
        });
      },
      { threshold: 0.08 }
    );
    io.observe(card);
  }

  window.addEventListener("portfolio-theme-change", () => {
    state.lastTime = performance.now();
    scheduleCatFrame();
  });

  scheduleCatFrame();
}

/* ==========================================================================
   LIGHTBOX DE MINIATURAS DE PROYECTOS
   ========================================================================== */

function openPreviewLightbox({ src, url, title, caption }) {
  const lightbox = document.getElementById("preview-lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const urlEl = document.getElementById("lightbox-url");
  const titleEl = document.getElementById("lightbox-title");
  const captionEl = document.getElementById("lightbox-caption");
  if (!lightbox || !imgEl) return;

  imgEl.src = src || "";
  imgEl.alt = title ? `Captura ampliada de ${title}` : "Captura ampliada del proyecto";
  if (urlEl) urlEl.textContent = url || "vista-previa.local";
  if (titleEl) titleEl.textContent = title || "Vista de Interfaz";
  if (captionEl) captionEl.textContent = caption || "";

  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePreviewLightbox() {
  const lightbox = document.getElementById("preview-lightbox");
  if (!lightbox || !lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function setupProjectPreviews() {
  const triggers = document.querySelectorAll(".project-preview-window");
  const lightbox = document.getElementById("preview-lightbox");
  const closeBtn = document.getElementById("lightbox-close-btn");

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      openPreviewLightbox({
        src: btn.getAttribute("data-preview-src"),
        url: btn.getAttribute("data-preview-url"),
        title: btn.getAttribute("data-preview-title"),
        caption: btn.getAttribute("data-preview-caption"),
      });
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closePreviewLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closePreviewLightbox();
    });
  }
}

/* ==========================================================================
   INICIALIZACIÓN GLOBAL
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  let savedUser = "DrUribe69";
  try {
    savedUser = localStorage.getItem("portfolio_github_user") || "DrUribe69";
  } catch (_) {}
  updateGitHubUsername(savedUser);

  setupPixelThemeSwitch();
  setupScrollReveal();
  setupMetricCounters();
  setupScrollTelemetry();
  setupHeroInspector();
  setupSkillPixelMatrix();
  setupTelemetryDashboard();
  setupSegmentedFilters();
  setupProjectCardTabs();
  setupProjectPreviews();
  setupRecruiterCat();
  setupCopyButtons();
  setupSpotlight();
  setupMobileMenu();

  const techModal = document.getElementById("tech-modal");
  if (techModal) {
    techModal.addEventListener("click", (e) => {
      if (e.target === techModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const spotlight = document.getElementById("spotlight-modal");
      if (spotlight && spotlight.classList.contains("open")) {
        closeSpotlight();
      } else {
        openSpotlight();
      }
      return;
    }

    if (e.key === "Escape") {
      closeModal();
      closePreviewLightbox();
      closeSpotlight();
      closeMobileMenu();
    }
  });
});
