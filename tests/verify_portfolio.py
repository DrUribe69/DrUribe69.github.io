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

    # 1. Zero gradients rule (strictly solid Apple Pro Dark)
    gradient_pattern = re.compile(r"(linear-gradient|radial-gradient|conic-gradient)", re.IGNORECASE)
    if gradient_pattern.search(css) or gradient_pattern.search(html):
        errors.append("Found forbidden CSS gradient in styles.css or index.html")

    # 2. Zero AI-style decorative emojis / sparkles
    ai_icon_pattern = re.compile(r"[\u2728\U0001F916\U0001F680\U0001F525\U0001F9E0]")
    if ai_icon_pattern.search(html) or ai_icon_pattern.search(js):
        errors.append("Found forbidden AI/decorative emoji icon in HTML or JS")

    # 3. Apple Dark solid color tokens, typography, and motion accessibility
    for token in [
        "#000000",
        "#111111",
        "#F5F5F7",
        "#86868B",
        "-apple-system",
        "SF Pro Display",
        "SF Mono",
        "--ease-apple",
        "prefers-reduced-motion",
    ]:
        if token.lower() not in css.lower():
            errors.append(f"Missing Apple design/motion token in styles.css: {token}")

    # 4. Required portfolio content & projects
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

    # 5. Required interactive components (including Skill Pixel-Matrix Analyzer)
    required_interactive_markers = [
        "reading-progress",
        "hero-inspector",
        "spotlight-modal",
        "mobile-nav-drawer",
        "toast-notification",
        "experience-timeline",
        "project-card-tabs",
        "skill-matrix-card",
        "skill-matrix-canvas",
        "matrix-legend-grid",
        "matrix-rescan-btn",
        "theme-toggle-btn",
        "theme-toggle-canvas",
        "telemetry-dashboard",
        "telemetry-main-canvas",
        "telemetry-pipeline-canvas",
        "kpi-spark-canvas",
        "recruiter-cat-card",
        "recruiter-cat-canvas",
        "portfolio-colophon",
        "data-reveal",
        "data-copy",
    ]
    for marker in required_interactive_markers:
        if marker not in html:
            errors.append(f"Missing interactive component/marker in index.html: {marker}")

    # 6. Verify 9 pure technical skills in SKILL_MATRIX_ITEMS (and no DIAN/RIPS inside it)
    matrix_match = re.search(r"const\s+SKILL_MATRIX_ITEMS\s*=\s*\[(.*?)\];", js, re.DOTALL)
    if not matrix_match:
        errors.append("Missing SKILL_MATRIX_ITEMS definition in app.js")
    else:
        matrix_block = matrix_match.group(1)
        for code in ['"PY"', '"DJ"', '"SQL"', '"JS"', '"VUE"', '"API"', '"BI"', '"IA"', '"OPS"', '"XLS"', '"NJS"', '"SPR"']:
            if code not in matrix_block:
                errors.append(f"Missing skill block code {code} in SKILL_MATRIX_ITEMS")
        if "Excel" not in matrix_block or "Tableau" not in matrix_block:
            errors.append("SKILL_MATRIX_ITEMS must include Excel and Tableau")
        if "isBasic: true" not in matrix_block:
            errors.append("SKILL_MATRIX_ITEMS must mark Junior frameworks as foundational (isBasic: true)")
        if re.search(r"\b(DIAN|RIPS)\b", matrix_block, re.IGNORECASE):
            errors.append("SKILL_MATRIX_ITEMS must not include DIAN or RIPS per user instruction")

    # 6b. Verify continuous internal pixel dot motion (runners + time-varying spatial wave, not static mask)
    if "runners" not in js or "flowField" not in js:
        errors.append("Missing continuous internal dot motion (runners / flowField) in setupSkillPixelMatrix")

    # 6c. Verify Apple Light theme tokens and pixel-swarm theme switch engine
    if 'html[data-theme="light"]' not in css or "#1d1d1f" not in css.lower():
        errors.append("Missing Apple Light theme tokens (html[data-theme='light'], #1D1D1F) in styles.css")
    if "setupPixelThemeSwitch" not in js:
        errors.append("Missing setupPixelThemeSwitch implementation in app.js")
    if "setupTelemetryDashboard" not in js:
        errors.append("Missing setupTelemetryDashboard implementation in app.js")
    if "desarrollo de software full stack" not in html.lower():
        errors.append("Missing Dev-first headline/hierarchy in index.html")

    # 6d. Regression checks: Hero COPNIA CTA, Header non-overlapping flex, and Light Mode vivid pigments
    hero_match = re.search(r'<div class="hero-cta-group">(.*?)</div>', html, re.DOTALL)
    if not hero_match or "tramites.copnia.gov.co" not in hero_match.group(1):
        errors.append("Hero CTA group must include direct COPNIA verification link")

    brand_css_match = re.search(r"\.brand-identity\s*\{([^}]*)\}", css)
    if not brand_css_match or "min-width: 0" in brand_css_match.group(1) or "flex-shrink: 0" not in brand_css_match.group(1):
        errors.append(".brand-identity must have flex-shrink: 0 and must not have min-width: 0 (causes header overlap)")

    if "getThemeRgb" not in js:
        errors.append("Missing getThemeRgb high-contrast Light Mode color booster in app.js")

    if re.search(r"\bHCE\b", html) or re.search(r"\bHCE\b", js):
        errors.append("Use HRC (Hospital Regional de Chiquinquirá) instead of HCE acronym")

    if re.search(r"\bingesta\b", html, re.IGNORECASE) or re.search(r"\bingesta\b", js, re.IGNORECASE):
        errors.append("Avoid 'ingesta' terminology; use 'Ingeniería de Datos' / 'Extracción' instead")

    # 6e. Verify telemetry dev chart reflects the 4 analyzed projects (Cafeteria, celulares, Gym, H)
    for marker in ["12,794", "21,914", "9,386", "2,031", "Leaflet", "SimpleJWT"]:
        if marker not in js and marker not in html:
            errors.append(f"Missing real analyzed project metric/technology in portfolio: {marker}")

    # 6f. Regression check: prevent ResizeObserver on parent container from wiping canvases on hover text wrap
    if "ro.observe(root)" in js or "mainCanvas.width !== nextMainW" not in js:
        errors.append("Canvas resize must guard width/height changes and must not observe text-wrapping root container")

    # 6g. Plain Spanish clarity: no simulated ops/s, LOC jargon, or fake live-load button
    if "ops/s" in html or "ops/s" in js or re.search(r"\bLOC\b", html) or re.search(r"\bLOC\b", js):
        errors.append("Avoid cryptic 'ops/s' or 'LOC' jargon; use clear Spanish labels ('líneas', 'FLUJO END-TO-END')")
    if "Simular Carga en Vivo" in html:
        errors.append("Avoid simulated live server load button; keep architecture view authentic")

    # 6h. Recruiter-facing tone: never address the portfolio owner in 2nd person or expose local Documents/ paths
    forbidden_owner_phrases = [
        "tu perfil",
        "tus 4 proyectos",
        "tus sistemas",
        "tus proyectos",
        "tus repositorios",
        "carpeta documents",
        "carpeta cafeteria",
        "carpeta celulares",
        "carpeta gym",
        "carpeta h",
    ]
    combined_lower = (html + "\n" + js).lower()
    for phrase in forbidden_owner_phrases:
        if phrase in combined_lower:
            errors.append(f"Found non-recruiter-facing phrase '{phrase}'; copy must address the recruiter")

    # 6i. Regression check: project filter segmented control must scope .filter-btn queries to #project-filter-control
    if 'document.querySelector(".filter-btn' in js or 'document.querySelectorAll(".filter-btn' in js:
        errors.append("Unscoped .filter-btn query in app.js collides with telemetry segmented control")

    if "setupRecruiterCat" not in js or "curGazeX" not in js:
        errors.append("Missing setupRecruiterCat global cursor-tracking gaze (curGazeX) in app.js")

    # 7. No raw Markdown backticks leaked inside visible HTML content
    if re.search(r"`[^`]+`", html):
        errors.append("Found raw Markdown backticks in index.html; use <code> tags instead")

    # 8. GitHub username input should NOT clutter the main projects toolbar
    if 'id="github-user-input"' in html:
        errors.append("github-user-input should live inside the GitHub config modal, not the main page")

    # 9. DOM / JS interactive wiring verification
    ids = set(re.findall(r'id="([^"]+)"', html))
    for anchor in re.findall(r'href="#([^"]+)"', html):
        if anchor not in ids:
            errors.append(f"Broken internal anchor link: #{anchor}")

    for modal_key in re.findall(r"openModal\('([^']+)'\)", html):
        if f'"{modal_key}"' not in js:
            errors.append(f"openModal('{modal_key}') references unknown key in app.js")

    inspector_tabs = set(re.findall(r'data-inspector-tab="([^"]+)"', html))
    inspector_panels = set(re.findall(r'data-inspector-panel="([^"]+)"', html))
    if inspector_tabs != inspector_panels:
        errors.append(f"Mismatch between inspector tabs {inspector_tabs} and panels {inspector_panels}")

    for layer in re.findall(r'data-stack-layer="([^"]+)"', html):
        if f"{layer}:" not in js:
            errors.append(f"Inspector stack layer '{layer}' not defined in INSPECTOR_STACK in app.js")

    # 10. Privacy check: ensure personal references' private phone numbers (page 3 of CV) are not leaked
    forbidden_private_phones = ["3107912817", "3117602192", "3167750381", "3204947884"]
    for phone in forbidden_private_phones:
        if phone in html or phone in js:
            errors.append(f"Found private third-party phone number in public files: {phone}")

    if errors:
        for err in errors:
            print(f"[FAIL] {err}")
        return 1

    print("[PASS] All portfolio design, skill pixel-matrix, interactivity, DOM wiring, and security checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
