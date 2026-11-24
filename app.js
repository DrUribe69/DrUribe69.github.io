/* ==========================================================================
   JOHAN SNAYDER ROZO PEÑA — PORTAFOLIO DE INGENIERÍA DE SISTEMAS
   Motor Interactivo Apple Pro Dark:
   Scroll Reveal, Contadores, Inspector Hero, Segmented Control, Pestañas,
   Timeline Progresivo, Spotlight (Ctrl+K), Menú Móvil y Toast de Copiado
   ========================================================================== */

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
    note: "Extracción y depuración masiva desde HCE, validación normativa DIAN/MinSalud y tableros gerenciales de auditoría.",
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
      "Separación limpia de responsabilidades entre ingesta PDF, definición de modelos de dominio, ingeniería de prompts e interfaz de usuario.",
      "Sanitización GitHub: Exclusión estricta de <code>credentials.json</code> y entornos virtuales <code>venv/</code>.",
    ],
  },
  "github-guide": {
    kicker: "FLUJO DE PUBLICACIÓN Y CONFIGURACIÓN GITHUB",
    title: "Sincronización de tus Repositorios en GitHub",
    description:
      "Personaliza tu usuario de GitHub aquí para actualizar al instante todos los enlaces del portafolio. Tus proyectos locales están listos para sanitización automática mediante scripts/prepare_github_repos.py.",
    hasGitHubEditor: true,
    tree: `# Repositorios preparados para tu cuenta de GitHub:
1. johanrozo.github.io (o portafolio-johan-rozo)  -> Esta página web (Carpeta HV)
2. cafeteria-pos-mantecados                       -> Carpeta Documents/Cafeteria
3. celulares-reacondicionados-ecommerce           -> Carpeta Documents/Celulares
4. the-brothers-gym-erp                           -> Carpeta Documents/Gym
5. hashi-ecosystem-web                            -> Carpeta Documents/H
6. langchain-cv-evaluator-rag                     -> Carpeta Documents/LangChain
7. sistema-gestion-parqueadero                    -> Carpeta Desktop/Sistema gestion de parqueadero`,
    highlights: [
      "Protección automática de datos: Ninguna base de datos <code>db.sqlite3</code> con clientes reales, ni archivos <code>.env</code>, <code>credentials.json</code>, <code>venv/</code> o instaladores <code>.exe</code> se subirán a GitHub.",
      "Los cambios del usuario de GitHub se guardan localmente en tu navegador y actualizan todos los botones y rutas de repositorios.",
    ],
  },
};

const SPOTLIGHT_ACTIONS = [
  { group: "Navegación", title: "Ir a Capacidades Técnicas", sub: "01 · Bento Grid de 4 pilares", keywords: "capacidades stack sql python", run: () => jumpToSection("capacidades") },
  { group: "Navegación", title: "Ir a Proyectos y Repositorios", sub: "02 · 07 sistemas documentados", keywords: "proyectos github repositorios codigo", run: () => jumpToSection("proyectos") },
  { group: "Navegación", title: "Ir a Experiencia Profesional", sub: "03 · Hospital, ORINTECH IBM, Docencia", keywords: "experiencia trabajo hospital ibm orintech av villas", run: () => jumpToSection("experiencia") },
  { group: "Navegación", title: "Ir a Credenciales y COPNIA", sub: "04 · Título UNISANGIL & Certificaciones", keywords: "credenciales copnia titulo certificaciones udemy mintic", run: () => jumpToSection("credenciales") },
  { group: "Navegación", title: "Ir a Contacto Directo", sub: "05 · Correo, WhatsApp y Ubicación", keywords: "contacto correo telefono whatsapp", run: () => jumpToSection("contacto") },
  { group: "Proyectos", title: 'Arquitectura: Sistema POS "Mantecados"', sub: "Django · HTMX · ESC/POS · Telegram Bot", keywords: "cafeteria pos mantecados django htmx telegram", run: () => openModal("proj-cafeteria") },
  { group: "Proyectos", title: "Arquitectura: E-Commerce Celulares Reacondicionados", sub: "Django REST Framework · Vue 3 · Wompi", keywords: "celulares ecommerce vue drf wompi envia tcc", run: () => openModal("proj-celulares") },
  { group: "Proyectos", title: "Arquitectura: The Brother's Gym ERP", sub: "Django 6 · ApexCharts · Build Portable", keywords: "gym erp membresias django apexcharts excel", run: () => openModal("proj-gym") },
  { group: "Proyectos", title: "Arquitectura: HASHI (まもる) Web Platform", sub: "Vue 3 · TypeScript · Localizador GPS", keywords: "hashi vue typescript gps adopcion", run: () => openModal("proj-hashi") },
  { group: "Proyectos", title: "Arquitectura: Evaluador CV & Asistente Legal RAG", sub: "Python · LangChain · Pydantic · Streamlit", keywords: "langchain rag ia cv evaluador pydantic streamlit", run: () => openModal("proj-langchain") },
  { group: "Acciones Rápidas", title: "Copiar Correo Electrónico", sub: "rozojohan310@gmail.com", keywords: "copiar email correo", run: () => copyText("rozojohan310@gmail.com", "Correo electrónico") },
  { group: "Acciones Rápidas", title: "Copiar Teléfono / WhatsApp", sub: "+57 322 257 9506", keywords: "copiar telefono celular whatsapp", run: () => copyText("+57 322 257 9506", "Número de contacto") },
  { group: "Acciones Rápidas", title: "Copiar Matrícula Profesional COPNIA", sub: "151122-0825179 STD", keywords: "copiar matricula tarjeta copnia", run: () => copyText("151122-0825179 STD", "Matrícula COPNIA") },
  { group: "Acciones Rápidas", title: "Configurar Usuario de GitHub", sub: "Actualizar enlaces de repositorios", keywords: "github usuario configurar sincronizar", run: () => openModal("github-guide") },
];

let currentGitHubUser = "johanrozo";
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
  const username = (rawUsername || "johanrozo").trim().replace(/^@/, "") || "johanrozo";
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
  const sections = ["capacidades", "proyectos", "experiencia", "credenciales", "contacto"]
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
  const buttons = document.querySelectorAll(".filter-btn");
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

  const initialActive = document.querySelector(".filter-btn.active");
  requestAnimationFrame(() => moveSlider(initialActive));
  window.addEventListener("resize", () => {
    moveSlider(document.querySelector(".filter-btn.active"));
  });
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
    if (window.innerWidth > 960) closeMobileMenu();
  });
}

/* ==========================================================================
   INICIALIZACIÓN GLOBAL
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  let savedUser = "johanrozo";
  try {
    savedUser = localStorage.getItem("portfolio_github_user") || "johanrozo";
  } catch (_) {}
  updateGitHubUsername(savedUser);

  setupScrollReveal();
  setupMetricCounters();
  setupScrollTelemetry();
  setupHeroInspector();
  setupSegmentedFilters();
  setupProjectCardTabs();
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
      closeSpotlight();
      closeMobileMenu();
    }
  });
});
