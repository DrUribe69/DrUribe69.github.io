/* ==========================================================================
   JOHAN SNAYDER ROZO PEÑA — PORTAFOLIO DE INGENIERÍA DE SISTEMAS
   Módulo Interactivo: Filtros, Sincronización GitHub y Especificaciones Técnicas
   ========================================================================== */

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
      "Autenticación dual: `ModelBackend` estándar para administración y `ventas.auth.NoPasswordBackend` para operación ágil de cajeros en mostrador.",
      "Respaldo automático: Cada arranque de `iniciar_sistema.bat` genera copia fechada de `db.sqlite3` en `backups/` garantizando cero pérdida transaccional.",
      "Sanitización GitHub: Token de Telegram externalizado a variable de entorno (`TELEGRAM_BOT_TOKEN`) y exclusión de bases SQLite de clientes.",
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
      "Motor de precios transparente: Cálculo dinámico de descuento porcentual y clasificación estandarizada de estado de batería (>90%, >80%, >70%).",
      "Integración logística y pagos: Scripts y servicios de validación de webhooks para Wompi y cotizadores de transportadoras nacionales.",
      "Sanitización GitHub: Exclusión de `.env`, caché local `django_cache/` y `node_modules/`.",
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
      "Lógica híbrida de membresías: Soporte simultáneo para planes por vigencia de calendario (Mensualidad, Quincena, Estudiante) y planes por descuento de tiquetera (`VALERA_15`).",
      "Seguridad de indicadores: Protección por sesión mediante middleware dedicado para el módulo financiero de estadísticas y reportes de rango.",
      "Sanitización GitHub: Exclusión del binario embebido `Gym_Portable/python/`, archivos `.xlsx` de clientes y `db.sqlite3`.",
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
      "Arquitectura basada en componentes desacoplados con Vue 3 Composition API (`<script setup lang=\"ts\">`).",
      "Flujos modales sin pérdida de contexto para postulación de adopción y registro en lista de espera.",
      "Sanitización GitHub: Exclusión de artefactos temporales (`temp_docx.zip`, `dist/` y `.vercel/`).",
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
      "Determinismo estructural: Uso de `.with_structured_output(AnalisisCV)` con temperatura controlada (`0.2`) y bloque de contingencia ante PDFs corruptos.",
      "Separación limpia de responsabilidades entre ingesta PDF, definición de modelos de dominio, ingeniería de prompts e interfaz de usuario.",
      "Sanitización GitHub: Exclusión estricta de `credentials.json` y entornos virtuales `venv/`.",
    ],
  },
  "github-guide": {
    kicker: "FLUJO DE PUBLICACIÓN Y SEGURIDAD",
    title: "Sincronización de tus Repositorios en GitHub",
    description:
      "Todos tus proyectos locales han sido analizados y cuentan con un script automatizado de sanitización (scripts/prepare_github_repos.py) que genera los archivos .gitignore y README.md profesionales en cada carpeta antes de subirlos.",
    tree: `# Repositorios preparados para tu cuenta de GitHub:
1. johanrozo.github.io (o portafolio-johan-rozo)  -> Esta página web (Carpeta HV)
2. cafeteria-pos-mantecados                       -> Carpeta Documents/Cafeteria
3. celulares-reacondicionados-ecommerce           -> Carpeta Documents/Celulares
4. the-brothers-gym-erp                           -> Carpeta Documents/Gym
5. hashi-ecosystem-web                            -> Carpeta Documents/H
6. langchain-cv-evaluator-rag                     -> Carpeta Documents/LangChain
7. sistema-gestion-parqueadero                    -> Carpeta Desktop/Sistema gestion de parqueadero`,
    highlights: [
      "Protección automática de datos: Ninguna base de datos `db.sqlite3` con clientes reales, ni archivos `.env`, `credentials.json`, `venv/` o instaladores `.exe` se subirán a GitHub.",
      "Personalización instantánea: Escribe tu usuario de GitHub en el campo superior de la sección de Proyectos y todos los botones apuntarán automáticamente a tus repositorios.",
    ],
  },
};

function updateGitHubUsername(rawUsername) {
  const username = (rawUsername || "johanrozo").trim() || "johanrozo";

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

  try {
    localStorage.setItem("portfolio_github_user", username);
  } catch (_) {
    // Ignore storage errors in restricted environments
  }
}

function setupCategoryFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const tableRows = document.querySelectorAll(".tech-table tbody tr");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.style.display = filter === "all" || category === filter ? "block" : "none";
      });

      tableRows.forEach((row) => {
        const category = row.getAttribute("data-category");
        row.style.display = filter === "all" || category === filter ? "table-row" : "none";
      });
    });
  });
}

function openModal(specKey) {
  const spec = PROJECT_SPECS[specKey];
  const modal = document.getElementById("tech-modal");
  const kickerEl = document.getElementById("modal-kicker");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");

  if (!spec || !modal || !kickerEl || !titleEl || !bodyEl) return;

  kickerEl.textContent = spec.kicker;
  titleEl.textContent = spec.title;

  const highlightsHtml = spec.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  bodyEl.innerHTML = `
    <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6; margin-bottom: 16px;">
      ${spec.description}
    </p>
    <div class="section-kicker" style="margin-bottom: 6px;">ESTRUCTURA DEL REPOSITORIO</div>
    <div class="code-block">${spec.tree}</div>
    <div class="section-kicker" style="margin-bottom: 10px;">DECISIONES DE INGENIERÍA Y SEGURIDAD</div>
    <ul class="exp-bullets">${highlightsHtml}</ul>
  `;

  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("tech-modal");
  if (modal) {
    modal.classList.remove("open");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupCategoryFilters();

  const input = document.getElementById("github-user-input");
  let savedUser = "johanrozo";
  try {
    savedUser = localStorage.getItem("portfolio_github_user") || "johanrozo";
  } catch (_) {}

  if (input) {
    input.value = savedUser;
    input.addEventListener("input", (e) => {
      updateGitHubUsername(e.target.value);
    });
  }
  updateGitHubUsername(savedUser);

  const modal = document.getElementById("tech-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
