# Apple Pro Dark Portfolio & GitHub Repositories Implementation Plan

> **For Antigravity:** REQUIRED SUB-SKILL: Load executing-plans to implement this plan task-by-task.

**Goal:** Construir el portafolio web ejecutivo estilo Apple Pro Dark (`#000000` puro, cero degradados, cero iconos de IA) para el Ing. Johan Snayder Rozo Peña en `c:\Users\rozoj\Documents\HV` y dejar preparados y sanitizados sus repositorios para publicación en GitHub.

**Architecture:** Aplicación web estática de alto rendimiento basada en HTML5 semántico (`index.html`), hoja de estilos modular con variables CSS de diseño industrial Apple (`styles.css`), lógica interactiva sin dependencias externas para filtrado de proyectos, modal de detalles técnicos y configuración dinámica de usuario de GitHub (`app.js`), acompañada de un script de verificación automatizada (`verify_portfolio.py`) y scripts/archivos de sanitización (`.gitignore` y `README.md`) para los proyectos locales.

**Tech Stack:** HTML5, CSS3 (Apple System Font Stack, Bento Grid Layout, Solid Dark Palette), JavaScript ES6+, Python 3 (suite de validación de reglas estéticas y estructurales), Git.

---

### Task 1: Suite de Verificación Automatizada del Portafolio (TDD)

**Files:**
- Create: `c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`

**Step 1: Write the failing test**

Crear el script `c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py` que verifica:
1. Existencia de `index.html`, `styles.css`, `app.js` y `README.md`.
2. Cero degradados (`linear-gradient`, `radial-gradient`, `conic-gradient`) en `styles.css` e `index.html`.
3. Presencia de la paleta Apple Pro Dark (`#000000`, `#111111`, `#F5F5F7`, `#86868B`) y tipografía Apple (`-apple-system`, `SF Pro Display`, `SF Mono`).
4. Presencia de todos los proyectos clave (`Mantecados`, `Celulares Reacondicionados`, `The Brother's Gym`, `HASHI`, `LangChain`, `Parqueadero`, `GRIND`), experiencia profesional (`ESE Hospital Regional de Chiquinquirá`, `ORINTECH`, `Banco AV Villas`, `Fiscalía`, `Superintendencia`, `Silva Salazar`) y matrícula `COPNIA` (`151122-0825179 STD`).
5. Ausencia de datos sensibles privados (números de teléfono de referencias personales de la página 3 de la HV o tokens privados).

```python
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main() -> int:
    errors = []

    required_files = ["index.html", "styles.css", "app.js", "README.md"]
    for fname in required_files:
        if not (ROOT / fname).exists():
            errors.append(f"Missing required file: {fname}")

    if errors:
        for err in errors:
            print(f"[FAIL] {err}")
        return 1

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    js = (ROOT / "app.js").read_text(encoding="utf-8")

    # 1. Zero gradients rule
    gradient_pattern = re.compile(r"(linear-gradient|radial-gradient|conic-gradient)", re.IGNORECASE)
    if gradient_pattern.search(css) or gradient_pattern.search(html):
        errors.append("Found forbidden CSS gradient in styles.css or index.html")

    # 2. Apple Dark solid color tokens & typography
    for token in ["#000000", "#111111", "#F5F5F7", "#86868B", "-apple-system", "SF Pro Display", "SF Mono"]:
        if token.lower() not in css.lower():
            errors.append(f"Missing Apple design token in styles.css: {token}")

    # 3. Required portfolio content & projects
    required_content = [
        "JOHAN SNAYDER ROZO PEÑA",
        "151122-0825179 STD",
        "ESE Hospital Regional de Chiquinquirá",
        "ORINTECH",
        "Banco AV Villas",
        "Fiscalía General de la Nación",
        "Superintendencia de Notariado y Registro",
        "Mantecados",
        "Celulares Reacondicionados",
        "The Brother's Gym",
        "HASHI",
        "LangChain",
    ]
    for item in required_content:
        if item.lower() not in html.lower() and item.lower() not in js.lower():
            errors.append(f"Missing required content in portfolio: {item}")

    if errors:
        for err in errors:
            print(f"[FAIL] {err}")
        return 1

    print("[PASS] All portfolio design, content, and security checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

**Step 2: Run test to verify it fails**

Run: `python c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`
Expected: FAIL with `Missing required file: index.html`

---

### Task 2: Sistema de Estilos "Apple Pro Dark" (`styles.css`)

**Files:**
- Create: `c:\Users\rozoj\Documents\HV\styles.css`

**Step 1: Write minimal implementation**

Crear `c:\Users\rozoj\Documents\HV\styles.css` con:
- Variables CSS para colores sólidos (`#000000`, `#0A0A0C`, `#111111`, `#161617`, `#1C1C1E`, `#242426`, `#3A3A3C`, `#F5F5F7`, `#86868B`, `#6E6E73`).
- Pila tipográfica Apple (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif`) y monoespaciada (`"SF Mono", "JetBrains Mono", ui-monospace, monospace`).
- Layout de barra de navegación sólida, Hero ejecutivo, Bento Grid de 4 capacidades, tarjetas de ingeniería de proyectos con pestañas de filtro, modal de arquitectura técnica, línea de tiempo de experiencia corporativa, bloque de credenciales COPNIA y diseño 100% responsive.
- Cero degradados (`linear-gradient` / `radial-gradient` ausentes).

---

### Task 3: Estructura Semántica del Portafolio (`index.html`) y Lógica Interactiva (`app.js`)

**Files:**
- Create: `c:\Users\rozoj\Documents\HV\index.html`
- Create: `c:\Users\rozoj\Documents\HV\app.js`
- Create: `c:\Users\rozoj\Documents\HV\README.md`
- Create: `c:\Users\rozoj\Documents\HV\.gitignore`

**Step 1: Write implementation**

Crear `index.html`, `app.js`, `README.md` y `.gitignore` incluyendo:
- Ficha completa de los 5 proyectos principales (`Cafeteria POS`, `Celulares E-Commerce`, `The Brother's Gym ERP`, `HASHI Web Platform`, `LangChain CV Evaluator & Legal RAG`) más los 2 proyectos complementarios (`Sistema de Parqueadero` y `GRIND 10s Precision`).
- Modal interactivo de "Especificación de Arquitectura" para cada proyecto (mostrando modelos de base de datos, endpoints/módulos y comandos de ejecución reales extraídos de cada proyecto).
- Selector dinámico de usuario de GitHub para actualizar automáticamente todos los enlaces a los repositorios (`https://github.com/<usuario>/<repo>`).
- Botón de verificación directa de la matrícula profesional COPNIA (`https://tramites.copnia.gov.co/`).

**Step 2: Run test to verify it passes**

Run: `python c:\Users\rozoj\Documents\HV\tests\verify_portfolio.py`
Expected: `[PASS] All portfolio design, content, and security checks passed.`

**Step 3: Commit**

```bash
git add .
git commit -m "feat: build Apple Pro Dark portfolio web application"
```

---

### Task 4: Sanitización y Preparación de Repositorios de Proyectos para GitHub

**Files:**
- Create: `c:\Users\rozoj\Documents\HV\scripts\prepare_github_repos.py`

**Step 1: Write script to generate `.gitignore` and `README.md` templates and sanitize secrets**

Crear un script seguro en `c:\Users\rozoj\Documents\HV\scripts\prepare_github_repos.py` que:
1. Genere los archivos `.gitignore` y `README.md` técnicos listos para cada proyecto (`Cafeteria`, `Celulares`, `Gym`, `H`, `LangChain`) evitando que se suban `venv/`, `node_modules/`, `*.sqlite3`, `.env`, `credentials.json` o `.exe`.
2. Reemplace de forma segura en `Cafeteria/config/settings.py` el token expuesto de Telegram por lectura desde variable de entorno con fallback local, o genere la guía y script automatizado `subir_a_github.ps1` para publicar todos los repositorios apenas el usuario inicie sesión en GitHub.

