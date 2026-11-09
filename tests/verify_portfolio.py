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

    # 4. Privacy check: ensure personal references' private phone numbers (page 3 of CV) are not leaked
    forbidden_private_phones = ["3107912817", "3117602192", "3167750381", "3204947884"]
    for phone in forbidden_private_phones:
        if phone in html or phone in js:
            errors.append(f"Found private third-party phone number in public files: {phone}")

    if errors:
        for err in errors:
            print(f"[FAIL] {err}")
        return 1

    print("[PASS] All portfolio design, content, and security checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
