"""
Script de Sanitización y Preparación de Repositorios para GitHub
Autor: Ing. Johan Snayder Rozo Peña (COPNIA 151122-0825179 STD)

Este script prepara cada uno de tus proyectos en Documents/ (y Desktop/) con:
1. Un archivo .gitignore estricto que protege tus bases de datos SQLite de clientes,
   archivos .env, credentials.json, carpetas venv/, node_modules/ e instaladores .exe.
2. Un archivo README.md profesional documentando la arquitectura de cada proyecto.
3. Sanitización de TELEGRAM_BOT_TOKEN en Cafeteria/config/settings.py usando os.environ.get().
"""

import pathlib
import re

DOCS = pathlib.Path(r"C:\Users\rozoj\Documents")
DESKTOP = pathlib.Path(r"C:\Users\rozoj\Desktop")

COMMON_GITIGNORE = """# Entornos virtuales y dependencias
venv/
.venv/
env/
node_modules/
wheels/

# Compilados y caché
__pycache__/
*.py[cod]
*$py.class
django_cache/
dist/
.vercel/

# Bases de datos y respaldos con datos de clientes
*.sqlite3
*.sqlite3-journal
backups/
*.xlsx

# Credenciales y variables de entorno privadas
.env
.env.*
!.env.example
credentials.json
prontSeguridad.txt

# Binarios, instaladores y empaquetados portables
*.exe
*.rar
*.zip
*.mp4
*.docx
Gym_Portable/
temp_docx_extracted/
temp_output.html
error.html
error_reporte.html

# Sistema Operativo y Editores
.DS_Store
Thumbs.db
"""

PROJECTS = [
    {
        "folder": DOCS / "Cafeteria",
        "repo_name": "cafeteria-pos-mantecados",
        "title": "Sistema POS & Gestión Operativa 'Mantecados'",
        "stack": "Python · Django · HTMX (`django_htmx`) · SQLite · Impresión Térmica ESC/POS · Telegram Bot API",
        "description": (
            "Sistema transaccional de Punto de Venta (POS) diseñado para pastelerías y cafeterías. "
            "Incluye módulos de Ventas, Caja, Inventario, Productos, Encargos de Tortas, Fidelización "
            "de Clientes, autenticación ágil por PIN para cajeros, impresión directa en impresoras "
            "térmicas de 80mm (`XPrinter XP80`), alertas en tiempo real vía Telegram y respaldos automáticos."
        ),
    },
    {
        "folder": DOCS / "celulares",
        "repo_name": "celulares-reacondicionados-ecommerce",
        "title": "Plataforma E-Commerce de Celulares Reacondicionados",
        "stack": "Django 5 · Django REST Framework · SimpleJWT · Vue 3.5 · Vite · Pinia · Wompi · API Envia.com · Bots Telegram/WhatsApp",
        "description": (
            "Arquitectura Full Stack desacoplada para comercio electrónico de dispositivos móviles "
            "reacondicionados en Colombia. Incluye 7 apps Django con autenticación JWT, 37 vistas/componentes "
            "en Vue 3 + 10 stores en Pinia, checkout con Wompi, cotización logística nacional vía Envia.com "
            "(Servientrega, Coordinadora, TCC e Interrapidísimo) y alertas automáticas en Telegram/WhatsApp."
        ),
    },
    {
        "folder": DOCS / "Gym",
        "repo_name": "the-brothers-gym-erp",
        "title": "The Brother's Gym — Sistema ERP de Membresías, Caja y Auditoría",
        "stack": "Python · Django · Tailwind CSS · ApexCharts · Flatpickr · jsPDF · OpenPyXL",
        "description": (
            "Sistema de administración integral para centros de acondicionamiento físico. "
            "Controla membresías por vigencia de calendario y valeras por visitas, cuadre diario de caja "
            "(efectivo, consignación y mixto), analítica financiera protegida por sesión, alertas de "
            "vencimiento y cumpleaños, tarifas dinámicas y comando ETL de migración desde Excel."
        ),
    },
    {
        "folder": DOCS / "H",
        "repo_name": "hashi-ecosystem-web",
        "title": "HASHI (まもる) — Plataforma Web de Bienestar Animal y Localización GPS",
        "stack": "Vue 3.5 (Composition API) · TypeScript 6 · Tailwind CSS v4 · Leaflet Maps · VueUse Motion · Lenis",
        "description": (
            "Aplicación web 100% Frontend tipada para articular fundaciones de protección animal, "
            "tiendas aliadas, mapas geolocalizados interactivos con Leaflet y flujos modales de adopción."
        ),
    },
    {
        "folder": DOCS / "LangChain" / "LangChain",
        "repo_name": "langchain-cv-evaluator-rag",
        "title": "Evaluador Estructurado de Hojas de Vida & Asistente Legal RAG",
        "stack": "Python · LangChain (LCEL) · OpenAI Structured Outputs · Pydantic · Streamlit · PyPDF",
        "description": (
            "Suite de procesamiento inteligente de documentos en PDF. Incluye un evaluador de Hojas de Vida "
            "con salidas estructuradas validadas mediante Pydantic (`AnalisisCV`) y un asistente de consulta "
            "documental basado en Generación Aumentada por Recuperación (RAG)."
        ),
    },
    {
        "folder": DESKTOP / "Sistema gestion de parqueadero",
        "repo_name": "sistema-gestion-parqueadero",
        "title": "Sistema de Gestión Operativa de Parqueadero",
        "stack": "Python · Django 5 · SQLite · HTML5 / CSS3",
        "description": (
            "Sistema web local para el control de entradas, salidas y liquidación de tarifas de estacionamiento "
            "con arranque automatizado para estaciones Windows."
        ),
    },
    {
        "folder": DOCS / "game",
        "repo_name": "grind-precision-challenge",
        "title": "GRIND — Reto Interactivo de Precisión 10.00s",
        "stack": "HTML5 · CSS3 · JavaScript Vanilla (`requestAnimationFrame` & Canvas 2D)",
        "description": (
            "Aplicación web interactiva para activaciones promocionales en punto físico, con motor de "
            "cronometraje de alta precisión y efectos visuales en Canvas."
        ),
    },
]


def sanitize_cafeteria_settings(cafeteria_dir: pathlib.Path) -> None:
    settings_path = cafeteria_dir / "config" / "settings.py"
    if not settings_path.exists():
        return
    content = settings_path.read_text(encoding="utf-8")
    if "os.environ.get('TELEGRAM_BOT_TOKEN'" in content:
        return

    token_match = re.search(r"TELEGRAM_BOT_TOKEN\s*=\s*['\"]([^'\"]+)['\"]", content)
    if token_match and token_match.group(1):
        env_path = cafeteria_dir / ".env"
        existing_env = env_path.read_text(encoding="utf-8") if env_path.exists() else ""
        if "TELEGRAM_BOT_TOKEN=" not in existing_env:
            prefix = existing_env.rstrip() + "\n" if existing_env.strip() else ""
            env_path.write_text(f"{prefix}TELEGRAM_BOT_TOKEN={token_match.group(1)}\n", encoding="utf-8")
            print(f"[SAFE] Token respaldado localmente en {env_path} (excluido por .gitignore)")

    env_loader = (
        "import os\n"
        "_env_file = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '.env')\n"
        "if os.path.exists(_env_file):\n"
        "    with open(_env_file, encoding='utf-8') as _f:\n"
        "        for _line in _f:\n"
        "            if '=' in _line and not _line.strip().startswith('#'):\n"
        "                _k, _v = _line.strip().split('=', 1)\n"
        "                os.environ.setdefault(_k.strip(), _v.strip())\n"
    )
    if "_env_file =" not in content:
        content = env_loader + content

    content = re.sub(
        r"TELEGRAM_BOT_TOKEN\s*=\s*['\"][^'\"]*['\"]",
        "TELEGRAM_BOT_TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '')",
        content,
    )
    settings_path.write_text(content, encoding="utf-8")
    print(f"[OK] Sanitizado TELEGRAM_BOT_TOKEN en {settings_path}")


def prepare_all() -> None:
    for proj in PROJECTS:
        folder: pathlib.Path = proj["folder"]
        if not folder.exists():
            print(f"[SKIP] No se encontró {folder}")
            continue

        gitignore_path = folder / ".gitignore"
        gitignore_path.write_text(COMMON_GITIGNORE, encoding="utf-8")

        readme_path = folder / "README.md"
        if not readme_path.exists() or readme_path.stat().st_size < 300:
            readme_content = f"""# {proj['title']}

**Autor:** Ing. Johan Snayder Rozo Peña (COPNIA `151122-0825179 STD`)  
**Stack Técnico:** {proj['stack']}

---

## Descripción General

{proj['description']}

---

## Seguridad y Configuración

Este repositorio ha sido sanitizado para su publicación:
- Las bases de datos locales (`*.sqlite3`), respaldos de operación y credenciales privadas (`.env`) están excluidas mediante `.gitignore`.
- Para ejecutar en entorno de desarrollo, cree un entorno virtual (`python -m venv venv`), instale dependencias y ejecute las migraciones estándar.
"""
            readme_path.write_text(readme_content, encoding="utf-8")

        print(f"[READY] {proj['repo_name']} preparado en {folder}")

    sanitize_cafeteria_settings(DOCS / "Cafeteria")


if __name__ == "__main__":
    prepare_all()

